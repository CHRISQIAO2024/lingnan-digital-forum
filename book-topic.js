(function () {
  'use strict';
  const b = window.BOOK;
  const main = document.querySelector('#topic-main');
  if (!b || !main) return;

  const pageType = document.body.dataset.topic;
  const canonicalEl = document.querySelector('link[rel="canonical"]');
  const shareUrl = canonicalEl ? canonicalEl.href : location.href.split('#')[0];
  const shareTitle = document.title;
  const shareDesc = document.querySelector('meta[name="description"]')?.content || '';
  const formatDate = d => d.replace(/-/g, '.');

  const topBar = (label) => `
    <div class="topic-topbar wrap">
      <a class="topic-back" href="book.html">← 返回《AI进化十步法》图书主页</a>
      <span class="topic-crumb">${label}</span>
    </div>`;

  let galleryItems = [];

  function renderBootcampPage() {
    const bc = b.bootcamp;
    const activeYears = (bc.years || []).filter(y => (y.groups || []).some(g => (g.events || []).length > 0));
    const primaryYear = activeYears[0];
    const allEvents = primaryYear ? primaryYear.groups.flatMap(g => g.events || []) : [];
    const totalEvents = allEvents.length;
    const totalPhotos = allEvents.reduce((sum, ev) => sum + (ev.photos ? ev.photos.length : 0), 0);
    galleryItems = allEvents.flatMap(ev => (ev.photos || []).map(p => ({
      src: p.src,
      alt: p.alt,
      caption: `${formatDate(ev.date)} · ${ev.title}`
    })));

    let cursor = 0;
    return `
      ${topBar('AI进化实战训练营')}
      <section class="topic-hero wrap">
        <div class="eyebrow">${bc.eyebrow}</div>
        <h1>${bc.title}</h1>
        <p class="topic-lead">${bc.lead}</p>
        <div class="topic-prose">
          ${bc.paragraphs.map(p => `<p>${p}</p>`).join('')}
        </div>
        <p class="bootcamp-stats">${primaryYear ? primaryYear.year : 2026} 年度实践记录 ｜ ${totalEvents} 场授课与分享 ｜ ${totalPhotos} 张现场影像</p>
      </section>
      <section class="bootcamp-band topic-band">
        <div class="wrap bootcamp-wrap">
          <div class="bootcamp-bar">
            <h2 class="bootcamp-year-title">${primaryYear ? primaryYear.label : '2026 · 实践足迹'}</h2>
            <span class="topic-meta-note">按时间顺序完整记录 · 点击图片可放大浏览</span>
          </div>
          <div class="bootcamp-timeline">
            ${activeYears.map(y => `
              <div class="bootcamp-year-block">
                ${y.groups.map((g, gi) => `
                  <div class="bootcamp-group">
                    <div class="bootcamp-group-head">
                      <span class="bootcamp-group-num">${String(gi + 1).padStart(2, '0')}</span>
                      <h3>${g.title}</h3>
                    </div>
                    <ol class="bootcamp-events">
                      ${g.events.map(ev => {
                        const hasPhotos = ev.photos && ev.photos.length > 0;
                        const isPair = hasPhotos && ev.photos.length > 1;
                        const photosHtml = hasPhotos ? `
                          <div class="bootcamp-event-photos${isPair ? ' is-pair' : ''}">
                            ${ev.photos.map(p => {
                              const idx = cursor++;
                              return `<button type="button" class="bootcamp-thumb" data-gallery-index="${idx}" aria-label="放大查看 ${ev.date} ${ev.title}"><img src="${p.src}" width="${p.width}" height="${p.height}" loading="lazy" alt="${p.alt}"><span class="bootcamp-zoom" aria-hidden="true">查看大图 ↗</span></button>`;
                            }).join('')}
                          </div>` : '';
                        return `
                          <li class="bootcamp-event${hasPhotos ? '' : ' is-text-only'}">
                            <div class="bootcamp-event-head">
                              <time datetime="${ev.date}">${formatDate(ev.date)}</time>
                              <h4>${ev.title}</h4>
                            </div>
                            ${photosHtml}
                          </li>`;
                      }).join('')}
                    </ol>
                  </div>`).join('')}
              </div>`).join('')}
          </div>
          <div class="bootcamp-footer">
            <blockquote class="bootcamp-quote">${bc.quote}</blockquote>
            <a class="book-button" href="${bc.ctaHref}">${bc.ctaText}</a>
          </div>
        </div>
      </section>`;
  }

  function renderIntroPage() {
    galleryItems = (b.printPhotos || []).map(p => ({
      src: p.src,
      alt: p.alt,
      caption: p.label
    }));
    return `
      ${topBar('图书介绍')}
      <section class="wrap book-hero topic-hero-book">
        <div class="book-cover"><img src="assets/book/cover.png" width="662" height="993" alt="《AI进化十步法》出版社定稿封面"></div>
        <div class="book-opening">
          <div class="eyebrow">ABOUT THE BOOK</div>
          <h1>${b.title}</h1>
          <p class="book-subtitle">${b.subtitle}</p>
          <p class="book-byline">${b.authors} 著 <span>／</span> ${b.publisher}</p>
          <h2>${b.positioning}</h2>
          <p class="book-lead">${b.teaser}</p>
          <div class="book-actions">
            <a class="book-button book-button-primary" href="bootcamp.html">查看AI进化实战训练营 →</a>
            <a class="book-button book-button-secondary" href="#photos">图书实拍 ↓</a>
          </div>
        </div>
      </section>
      <section class="wrap book-section">
        <div class="book-section-label">
          <div class="eyebrow">INTRODUCTION</div>
          <h2>从一个真实问题开始。</h2>
          <p>作者：${b.authors}<br>出版：${b.publisher}</p>
        </div>
        <div class="book-reading">
          ${b.intro.map(p => `<p>${p}</p>`).join('')}
          <button class="copy-intro" type="button">复制本书简介</button>
          <span id="copy-status" role="status" aria-live="polite"></span>
        </div>
      </section>
      <section class="topic-audience-band">
        <div class="wrap topic-audience-wrap">
          <div class="eyebrow">WHO THIS BOOK IS FOR</div>
          <h2>适读对象</h2>
          <ul class="topic-audience-list">
            ${(b.audience || []).map(item => `<li>${item}</li>`).join('')}
          </ul>
          <p class="topic-audience-note">注：封面上方展示熊辉、管震、许珊、徐枢四位联袂推荐人（详见下方封面图与实拍图）。</p>
        </div>
      </section>
      <section id="photos" class="wrap book-photos">
        <div class="eyebrow">THE BOOK IN PRINT</div>
        <h2>翻开一本书，开始自己的实践。</h2>
        <div class="book-photo-grid">
          ${(b.printPhotos || []).map((p, i) => `
            <figure>
              <button type="button" data-gallery-index="${i}" aria-label="放大查看${p.label}">
                <img loading="lazy" src="${p.src}" alt="${p.alt}">
              </button>
              <figcaption>${p.label} · 点击查看大图</figcaption>
            </figure>`).join('')}
        </div>
      </section>
      <section id="purchase" class="book-purchase-band">
        <div class="wrap book-purchase">
          <div>
            <div class="eyebrow">PUBLISHER’S BOOKSHOP</div>
            <h2>从阅读，走向行动。</h2>
            <p>前往澳门科学出版社商城，了解并购买《AI进化十步法》。</p>
            <a class="book-button" href="${b.purchase.url}" target="_blank" rel="noopener noreferrer">前往出版社商城 · ${b.purchase.edition} ↗</a>
            <p class="purchase-note">点击链接或微信扫码进入商品页，按商城提示完成注册、登录及购买。<br>本二维码对应精装版，具体版本、价格及配送说明以商城页面为准。</p>
          </div>
          <figure>
            <a href="${b.purchase.url}" target="_blank" rel="noopener noreferrer" aria-label="出版社商城购书二维码，点击进入精装版商品页">
              <img src="${b.purchase.qr}" width="170" height="161" alt="澳门科学出版社商城购书二维码">
            </a>
            <figcaption>微信扫码进入出版社商城<br>也可点击二维码直接打开</figcaption>
          </figure>
        </div>
      </section>`;
  }

  function renderMethodologyPage() {
    galleryItems = [{
      src: 'assets/book/framework.jpg',
      alt: '术器道三个层面的十级台阶',
      caption: '术 · 器 · 道｜三个层面的十级台阶'
    }];
    return `
      ${topBar('AI进化方法论')}
      <section class="topic-hero wrap">
        <div class="eyebrow">METHODOLOGY</div>
        <h1>AI进化方法论</h1>
        <p class="topic-lead">从认知升级到超级个体，以“十级台阶”与“术·器·道”理解普通人的 AI 实践路径。</p>
        <div class="topic-jump-pills">
          <a href="#steps">十级台阶 ↓</a>
          <a href="#layers">术 · 器 · 道 ↓</a>
        </div>
      </section>
      <section id="steps" class="book-path-band">
        <div class="wrap book-section">
          <div class="book-section-label">
            <div class="eyebrow">TEN STEPS OF GROWTH</div>
            <h2>十步，走向持续成长。</h2>
            <p>从认知与工具出发，逐步走向能力、价值与影响力的成长。</p>
          </div>
          <ol class="book-steps">${b.steps.map((s, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${s}</li>`).join('')}</ol>
        </div>
      </section>
      <section id="layers" class="wrap book-framework">
        <div class="eyebrow">THREE PERSPECTIVES</div>
        <h2>术 · 器 · 道</h2>
        <p class="framework-lead">以个人成长十步为主线，从任务完成与技术能力组合两个视角，进一步理解 AI 实践。</p>
        <button type="button" class="framework-image" data-gallery-index="0" aria-label="放大查看术器道框架图">
          <img src="assets/book/framework.jpg" loading="lazy" alt="术器道三个层面的十级台阶，文字内容见下方展开说明">
          <span>点击放大查看完整图 ↗</span>
        </button>
        <p class="framework-caption">${b.frameworkCaption}</p>
        <div class="book-layers">
          ${b.layers.map(l => `
            <article>
              <span class="layer-name">${l.name}</span>
              <h3>${l.question}</h3>
              <p>${l.text}</p>
              <details open>
                <summary>十级台阶</summary>
                <ol>${l.steps.map(s => `<li>${s}</li>`).join('')}</ol>
              </details>
            </article>`).join('')}
        </div>
        <p class="framework-note">${b.frameworkNote}</p>
      </section>`;
  }

  function renderStoryPage() {
    return `
      ${topBar('本书背后的故事')}
      <section class="topic-hero wrap">
        <div class="eyebrow">THE STORY BEHIND THE BOOK</div>
        <h1>本书背后的故事</h1>
        <p class="topic-lead">从一次提议，到携手写作；从一个零代码普通人的摸索，到四十多位学员的共同实践。</p>
      </section>
      <section class="book-story-band">
        <article class="wrap book-story">
          ${b.story.map((p, i) => `<p${i === 0 ? ' class="story-first"' : ''}>${p}</p>`).join('')}
          <div class="book-closing">
            <p>${b.closing}</p>
            <p>${b.signature}</p>
          </div>
          <div class="topic-story-actions">
            <a class="book-button" href="bootcamp.html">查看2026年实战训练营足迹 →</a>
            <a class="link" href="book.html">返回《AI进化十步法》主页 ↗</a>
          </div>
        </article>
      </section>`;
  }

  const renderShareSection = () => `
    <section class="topic-share-band">
      <div class="wrap topic-share-card">
        <div class="topic-share-info">
          <div class="eyebrow">SHARE &amp; READ ON MOBILE</div>
          <h2>转发或手机扫码阅读</h2>
          <p>本页支持独立打开与微信转发。可直接复制当前正式网址，或使用微信“扫一扫”在手机上阅读。</p>
          <div class="topic-url-row">
            <input type="text" readonly value="${shareUrl}" aria-label="当前页面正式网址" id="topic-share-url">
            <button type="button" class="book-button" id="topic-copy-desktop">复制正式链接</button>
          </div>
          <p class="topic-share-status" id="topic-share-status" role="status" aria-live="polite"></p>
        </div>
        <figure class="topic-qr-box">
          <canvas id="topic-qr-canvas" aria-label="当前页面二维码"></canvas>
          <figcaption>微信扫码直达本专题</figcaption>
        </figure>
      </div>
    </section>`;

  const renderBottomDock = () => `
    <div class="topic-dock" role="region" aria-label="页面快捷操作">
      <div class="topic-dock-toast" id="topic-dock-toast" role="status" aria-live="polite" hidden></div>
      <div class="topic-dock-inner">
        <a class="dock-btn" href="book.html">← 图书主页</a>
        <button type="button" class="dock-btn" id="dock-copy-btn">复制链接</button>
        <button type="button" class="dock-btn dock-btn-primary" id="dock-share-btn">分享给朋友</button>
      </div>
    </div>`;

  let contentHtml = '';
  if (pageType === 'bootcamp') contentHtml = renderBootcampPage();
  else if (pageType === 'book-intro') contentHtml = renderIntroPage();
  else if (pageType === 'methodology') contentHtml = renderMethodologyPage();
  else if (pageType === 'book-story') contentHtml = renderStoryPage();

  main.innerHTML = contentHtml + renderShareSection();
  document.body.insertAdjacentHTML('beforeend', renderBottomDock());

  // Render local QR code
  const qrCanvas = document.querySelector('#topic-qr-canvas');
  if (qrCanvas && typeof window.renderLocalQR === 'function') {
    try { window.renderLocalQR(qrCanvas, shareUrl, 168); } catch {}
  }

  // Lightbox / gallery logic
  const d = document.querySelector('#book-image');
  if (d) {
    const dImg = d.querySelector('img');
    const dCaption = d.querySelector('p');
    const dCounter = d.querySelector('.dialog-counter');
    const dPrev = d.querySelector('.dialog-nav.prev');
    const dNext = d.querySelector('.dialog-nav.next');
    let idx = 0;
    let lastTrigger = null;
    let touchStartX = 0;

    const syncDialog = () => {
      const item = galleryItems[idx];
      if (!item) return;
      dImg.src = item.src;
      dImg.alt = item.alt;
      dCaption.textContent = item.caption;
      const multi = galleryItems.length > 1;
      dPrev.hidden = !multi;
      dNext.hidden = !multi;
      dCounter.hidden = !multi;
      if (multi) dCounter.textContent = `${idx + 1} / ${galleryItems.length}`;
    };
    const step = (delta) => {
      if (galleryItems.length < 2) return;
      idx = (idx + delta + galleryItems.length) % galleryItems.length;
      syncDialog();
    };
    document.querySelectorAll('[data-gallery-index]').forEach(el => {
      el.onclick = () => {
        lastTrigger = el;
        idx = Number(el.dataset.galleryIndex) || 0;
        syncDialog();
        d.showModal();
      };
    });
    dPrev.onclick = e => { e.stopPropagation(); step(-1); };
    dNext.onclick = e => { e.stopPropagation(); step(1); };
    d.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });
    d.addEventListener('touchstart', e => { if (e.touches.length === 1) touchStartX = e.touches[0].clientX; }, { passive: true });
    d.addEventListener('touchend', e => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) step(dx > 0 ? -1 : 1);
    });
    d.addEventListener('close', () => {
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
      lastTrigger = null;
    });
    d.querySelector('.close').onclick = () => d.close();
    d.onclick = e => { if (e.target === d) d.close(); };
  }

  // Copy intro button (for book-intro)
  const copyIntroBtn = document.querySelector('.copy-intro');
  if (copyIntroBtn) {
    copyIntroBtn.onclick = async () => {
      const text = `《${b.title}：${b.subtitle}》\n${b.authors} 著｜${b.publisher}\n\n${b.intro.join('\n\n')}`;
      const status = document.querySelector('#copy-status');
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = '已复制，可以直接转发。';
      } catch {
        status.textContent = '暂时无法自动复制，请选中上方简介文字复制。';
      }
    };
  }

  // Copy & Share helpers
  const toastEl = document.querySelector('#topic-dock-toast');
  const statusEl = document.querySelector('#topic-share-status');
  const urlInput = document.querySelector('#topic-share-url');
  let toastTimer = null;

  function showToast(msg) {
    if (statusEl) statusEl.textContent = msg;
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 4200);
  }

  async function copyCurrentUrl(successMsg) {
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(successMsg || '链接已复制，可直接粘贴转发。');
      return true;
    } catch {
      if (urlInput) {
        urlInput.focus();
        urlInput.select();
      }
      showToast('无法自动写入剪贴板，请长按或手动复制上方链接。');
      return false;
    }
  }

  document.querySelector('#topic-copy-desktop')?.addEventListener('click', () => copyCurrentUrl());
  document.querySelector('#dock-copy-btn')?.addEventListener('click', () => copyCurrentUrl());
  document.querySelector('#dock-share-btn')?.addEventListener('click', async () => {
    const isWeChat = /MicroMessenger/i.test(navigator.userAgent);
    if (isWeChat) {
      showToast('请点击右上角「···」菜单，选择「发送给朋友」或「分享到朋友圈」。');
      return;
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareDesc, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    await copyCurrentUrl('当前环境不支持系统直享，已复制链接，请粘贴发送给朋友。');
  });

  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto' }));
  }
})();
