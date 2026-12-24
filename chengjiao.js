(function () {
  var data = window.CHENGJIAO_DATA;
  if (!data) return;

  var lightbox = document.getElementById('cj-lightbox');
  var lightboxImg = document.getElementById('cj-lightbox-img');
  var lightboxCap = document.getElementById('cj-lightbox-caption');
  var lightboxClose = document.getElementById('cj-lightbox-close');
  var lastTrigger = null;

  function openLightbox(src, alt, caption, triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || '活动照片';
    lightboxCap.textContent = caption || alt || '';
    lightbox.showModal();
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (lightbox.open) {
      lightbox.close();
    }
  }

  lightbox.addEventListener('close', function () {
    lightboxImg.removeAttribute('src');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxImg.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.cj-photo-btn');
    if (!btn) return;
    var img = btn.querySelector('img');
    if (!img) return;
    openLightbox(img.src, img.alt, btn.getAttribute('data-caption') || img.alt, btn);
  });

  // Render council terms (default term-5)
  var tabsWrap = document.getElementById('cj-council-tabs');
  var panelWrap = document.getElementById('cj-council-panel');

  function renderTerm(termId) {
    var term = data.councilTerms.find(function (t) { return t.id === termId; }) || data.councilTerms[data.councilTerms.length - 1];
    tabsWrap.querySelectorAll('.cj-term-tab').forEach(function (tab) {
      var selected = tab.getAttribute('data-term') === term.id;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
    });

    panelWrap.innerHTML = '';
    var meta = document.createElement('p');
    meta.className = 'cj-council-meta';
    meta.textContent = term.label + '（' + term.period + '） · ' + term.note;
    panelWrap.appendChild(meta);

    var ul = document.createElement('ul');
    ul.className = 'cj-council-grid';
    term.members.forEach(function (m) {
      var li = document.createElement('li');
      var strong = document.createElement('strong');
      strong.textContent = m.name + '　' + m.role;
      var span = document.createElement('span');
      span.textContent = m.grade;
      li.appendChild(strong);
      li.appendChild(span);
      ul.appendChild(li);
    });
    panelWrap.appendChild(ul);
  }

  if (tabsWrap && panelWrap) {
    data.councilTerms.forEach(function (term) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cj-term-tab';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('data-term', term.id);
      btn.textContent = term.label;
      btn.addEventListener('click', function () {
        renderTerm(term.id);
      });
      tabsWrap.appendChild(btn);
    });
    renderTerm('term-5');
  }

  // Render events grid
  var eventsGrid = document.getElementById('cj-events-grid');
  var eventControllers = {};

  function setCardExpanded(ctrl, expanded) {
    ctrl.toggleBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    ctrl.toggleBtn.textContent = expanded ? '收起回顾 −' : '查看回顾 ＋';
    ctrl.body.hidden = !expanded;
    ctrl.card.classList.toggle('is-open', expanded);
  }

  function openEventFromHash() {
    var hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    var targetId = hash.slice(1);
    var ctrl = eventControllers[targetId];
    if (!ctrl) return;
    setCardExpanded(ctrl, true);
    requestAnimationFrame(function () {
      ctrl.card.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  }

  if (eventsGrid) {
    data.events.forEach(function (ev) {
      var card = document.createElement('article');
      card.className = 'cj-card';
      card.id = ev.id;

      var photoBtn = document.createElement('button');
      photoBtn.type = 'button';
      photoBtn.className = 'cj-photo-btn cj-card-cover';
      photoBtn.setAttribute('data-caption', ev.date + '　' + ev.title + (ev.coverCaption ? ' · ' + ev.coverCaption : ''));
      photoBtn.setAttribute('aria-label', '放大查看：' + ev.coverAlt);

      var coverImg = document.createElement('img');
      coverImg.src = ev.cover;
      coverImg.alt = ev.coverAlt;
      coverImg.loading = 'lazy';
      coverImg.decoding = 'async';
      photoBtn.appendChild(coverImg);
      card.appendChild(photoBtn);

      if (ev.coverCaption) {
        var coverCap = document.createElement('p');
        coverCap.className = 'cj-caption cj-cover-caption';
        coverCap.textContent = ev.coverCaption;
        card.appendChild(coverCap);
      }

      var head = document.createElement('div');
      head.className = 'cj-card-head';

      var dateEl = document.createElement('span');
      dateEl.className = 'cj-card-date';
      dateEl.textContent = ev.date + ' · ' + ev.category;
      head.appendChild(dateEl);

      var titleEl = document.createElement('h3');
      titleEl.className = 'cj-card-title';
      var titleBtn = document.createElement('button');
      titleBtn.type = 'button';
      titleBtn.className = 'cj-card-title-btn';
      titleBtn.textContent = ev.title;
      titleEl.appendChild(titleBtn);
      head.appendChild(titleEl);

      if (ev.subtitle) {
        var subEl = document.createElement('p');
        subEl.className = 'cj-card-subtitle';
        subEl.textContent = ev.subtitle;
        head.appendChild(subEl);
      }

      var locEl = document.createElement('p');
      locEl.className = 'cj-card-loc';
      locEl.textContent = '地点：' + ev.location;
      head.appendChild(locEl);
      card.appendChild(head);

      var toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'cj-toggle-btn';
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-controls', ev.id + '-body');
      toggleBtn.textContent = '查看回顾 ＋';
      card.appendChild(toggleBtn);

      var body = document.createElement('div');
      body.className = 'cj-card-body';
      body.id = ev.id + '-body';
      body.hidden = true;

      if (ev.paragraphs && ev.paragraphs.length) {
        var articleBox = document.createElement('article');
        articleBox.className = 'cj-press-article';

        if (ev.articleTitle) {
          var aTitle = document.createElement('h4');
          aTitle.className = 'cj-press-title';
          aTitle.textContent = ev.articleTitle;
          articleBox.appendChild(aTitle);
        }

        if (ev.articleSubtitle) {
          var aSub = document.createElement('p');
          aSub.className = 'cj-press-subtitle';
          aSub.textContent = ev.articleSubtitle;
          articleBox.appendChild(aSub);
        }

        var proseDiv = document.createElement('div');
        proseDiv.className = 'cj-prose';
        ev.paragraphs.forEach(function (paraText) {
          var p = document.createElement('p');
          p.textContent = paraText;
          proseDiv.appendChild(p);
        });
        articleBox.appendChild(proseDiv);
        body.appendChild(articleBox);
      } else if (ev.summary) {
        var summaryP = document.createElement('p');
        summaryP.className = 'cj-card-summary';
        summaryP.textContent = ev.summary;
        body.appendChild(summaryP);
      }

      if (ev.reports) {
        var reports = document.createElement('div');
        reports.className = 'cj-prose';
        ev.reports.forEach(function (report) {
          var row = document.createElement('p');
          var link = document.createElement('a');
          link.className = 'cj-text-link';
          link.href = report.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = report.title + ' ↗';
          row.append(report.label + ' · ', link);
          reports.appendChild(row);
        });
        body.appendChild(reports);
      }

      if (ev.photos && ev.photos.length) {
        var moreGrid = document.createElement('div');
        moreGrid.className = 'cj-more-grid';
        if (ev.photos.length === 2) {
          moreGrid.classList.add('cj-more-grid-2');
        }
        ev.photos.forEach(function (ph) {
          var fig = document.createElement('figure');
          fig.className = 'cj-more-item';
          var pBtn = document.createElement('button');
          pBtn.type = 'button';
          pBtn.className = 'cj-photo-btn';
          pBtn.setAttribute('data-caption', ev.date + '　' + ph.caption);
          pBtn.setAttribute('aria-label', '放大查看：' + ph.alt);

          var img = document.createElement('img');
          img.src = ph.src;
          img.alt = ph.alt;
          img.loading = 'lazy';
          img.decoding = 'async';
          pBtn.appendChild(img);
          fig.appendChild(pBtn);

          var cap = document.createElement('figcaption');
          cap.className = 'cj-caption';
          cap.textContent = ph.caption;
          fig.appendChild(cap);

          moreGrid.appendChild(fig);
        });
        body.appendChild(moreGrid);
      }

      if (ev.credits) {
        var creditsP = document.createElement('p');
        creditsP.className = 'cj-credits';
        creditsP.textContent = ev.credits;
        body.appendChild(creditsP);
      }

      var ctrl = { card: card, toggleBtn: toggleBtn, body: body };
      eventControllers[ev.id] = ctrl;

      function handleToggle() {
        var expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        setCardExpanded(ctrl, !expanded);
        if (expanded) {
          card.scrollIntoView({ behavior: 'auto', block: 'nearest' });
        }
      }

      toggleBtn.addEventListener('click', handleToggle);
      titleBtn.addEventListener('click', handleToggle);

      card.appendChild(body);
      eventsGrid.appendChild(card);
    });

    openEventFromHash();
    window.addEventListener('hashchange', openEventFromHash);
  }
})();
