/* Lightweight local QR Code generator (Byte mode, EC Level M, Versions 1-6) */
(function (global) {
  'use strict';

  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) {
    EXP[i] = x;
    EXP[i + 255] = x;
    LOG[x] = i;
    x = (x << 1) ^ (x & 128 ? 0x11d : 0);
  }
  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

  function rsPoly(ecLen) {
    let p = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(p.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < p.length; j++) {
        next[j] ^= p[j];
        next[j + 1] ^= gfMul(p[j], factor);
      }
      p = next;
    }
    return p;
  }

  function rsEncode(data, ecLen) {
    const gen = rsPoly(ecLen);
    const res = new Uint8Array(data.length + ecLen);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // [version, dataCodewords, ecPerBlock, blocksGroup1, dataPerBlock1, blocksGroup2, dataPerBlock2, alignPos]
  const SPECS = [
    null,
    [1, 16, 10, 1, 16, 0, 0, []],
    [2, 28, 16, 1, 28, 0, 0, [6, 18]],
    [3, 44, 26, 1, 44, 0, 0, [6, 22]],
    [4, 64, 18, 2, 32, 0, 0, [6, 26]],
    [5, 86, 24, 2, 43, 0, 0, [6, 30]],
    [6, 108, 16, 4, 27, 0, 0, [6, 34]]
  ];

  function encodeData(text) {
    const bytes = new TextEncoder().encode(text);
    let spec = null;
    for (let v = 1; v < SPECS.length; v++) {
      if (bytes.length + 2 <= SPECS[v][1]) {
        spec = SPECS[v];
        break;
      }
    }
    if (!spec) throw new Error('URL too long for QR v1-6');
    const [ver, totalData, ecLen, b1, d1, b2, d2] = spec;
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(4, 4); // Byte mode
    pushBits(bytes.length, 8);
    for (const b of bytes) pushBits(b, 8);
    const maxBits = totalData * 8;
    for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const pads = [0xec, 0x11];
    for (let i = 0; bits.length < maxBits; i++) pushBits(pads[i % 2], 8);

    const codewords = new Uint8Array(totalData);
    for (let i = 0; i < totalData; i++) {
      let byte = 0;
      for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i * 8 + b];
      codewords[i] = byte;
    }

    const blocks = [];
    const ecs = [];
    let offset = 0;
    for (let i = 0; i < b1; i++) {
      const slice = codewords.slice(offset, offset + d1);
      offset += d1;
      blocks.push(slice);
      ecs.push(rsEncode(slice, ecLen));
    }
    for (let i = 0; i < b2; i++) {
      const slice = codewords.slice(offset, offset + d2);
      offset += d2;
      blocks.push(slice);
      ecs.push(rsEncode(slice, ecLen));
    }

    const finalBytes = [];
    const maxD = Math.max(d1, d2);
    for (let i = 0; i < maxD; i++) {
      for (const bl of blocks) if (i < bl.length) finalBytes.push(bl[i]);
    }
    for (let i = 0; i < ecLen; i++) {
      for (const ec of ecs) finalBytes.push(ec[i]);
    }
    return { ver, finalBytes, align: spec[7] };
  }

  function buildMatrix(text) {
    const { ver, finalBytes, align } = encodeData(text);
    const size = ver * 4 + 17;
    const mod = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const fixed = Array.from({ length: size }, () => new Uint8Array(size));

    const setMod = (r, c, val, isFixed) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      mod[r][c] = val;
      if (isFixed) fixed[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r, cc = c0 + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const inBox = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const dark = inBox && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
          setMod(rr, cc, dark ? 1 : 0, true);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setMod(6, i, i % 2 === 0 ? 1 : 0, true);
      setMod(i, 6, i % 2 === 0 ? 1 : 0, true);
    }
    setMod(size - 8, 8, 1, true);

    if (align.length) {
      for (const r of align) {
        for (const c of align) {
          if (fixed[r][c]) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
              setMod(r + dr, c + dc, dark ? 1 : 0, true);
            }
          }
        }
      }
    }

    // Reserve format info areas
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        fixed[8][i] = 1;
        fixed[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      fixed[8][size - 1 - i] = 1;
      if (i < 7) fixed[size - 1 - i][8] = 1;
    }

    // Place data bits
    const allBits = [];
    for (const b of finalBytes) {
      for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
    }
    let bitIdx = 0;
    let up = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const r = up ? size - 1 - i : i;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!fixed[r][c]) {
            mod[r][c] = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          }
        }
      }
      up = !up;
    }

    // Format info for EC Level M (00) + mask 0..7
    const FORMAT_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];
    const applyMaskAndFormat = (grid, mask) => {
      const out = grid.map(row => new Int8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (fixed[r][c]) continue;
          let inv = false;
          if (mask === 0) inv = (r + c) % 2 === 0;
          else if (mask === 1) inv = r % 2 === 0;
          else if (mask === 2) inv = c % 3 === 0;
          else if (mask === 3) inv = (r + c) % 3 === 0;
          else if (mask === 4) inv = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
          else if (mask === 5) inv = ((r * c) % 2) + ((r * c) % 3) === 0;
          else if (mask === 6) inv = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
          else inv = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
          if (inv) out[r][c] ^= 1;
        }
      }
      const fmt = FORMAT_M[mask];
      for (let i = 0; i < 15; i++) {
        const bit = (fmt >> i) & 1;
        if (i < 6) out[i][8] = bit;
        else if (i < 8) out[i + 1][8] = bit;
        else out[size - 15 + i][8] = bit;
        if (i < 8) out[8][size - 1 - i] = bit;
        else if (i < 9) out[8][15 - i] = bit;
        else out[8][14 - i] = bit;
      }
      return out;
    };

    const scorePenalty = (g) => {
      let score = 0;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (g[r][c] === g[r][c - 1]) run++;
          else { if (run >= 5) score += run - 2; run = 1; }
        }
        if (run >= 5) score += run - 2;
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (g[r][c] === g[r - 1][c]) run++;
          else { if (run >= 5) score += run - 2; run = 1; }
        }
        if (run >= 5) score += run - 2;
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = g[r][c];
          if (v === g[r][c + 1] && v === g[r + 1][c] && v === g[r + 1][c + 1]) score += 3;
        }
      }
      return score;
    };

    let best = null, bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const cand = applyMaskAndFormat(mod, m);
      const sc = scorePenalty(cand);
      if (sc < bestScore) { bestScore = sc; best = cand; }
    }
    return best;
  }

  global.renderLocalQR = function (canvas, text, pxSize) {
    if (!canvas || !canvas.getContext) return false;
    const matrix = buildMatrix(text);
    const quiet = 4;
    const count = matrix.length + quiet * 2;
    const size = pxSize || 168;
    const scale = Math.max(2, Math.floor(size / count));
    const finalPx = count * scale;
    canvas.width = finalPx;
    canvas.height = finalPx;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, finalPx, finalPx);
    ctx.fillStyle = '#102c4b';
    for (let r = 0; r < matrix.length; r++) {
      for (let c = 0; c < matrix.length; c++) {
        if (matrix[r][c] === 1) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    return true;
  };
})(window);
