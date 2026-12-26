const b=window.BOOK, bookMain=document.querySelector('#book-main');
const bc=b.bootcamp||{};
const activeYears=(bc.years||[]).filter(y=>(y.groups||[]).some(g=>(g.events||[]).length>0));
const primaryYear=activeYears[0];
const allEvents=primaryYear?primaryYear.groups.flatMap(g=>g.events||[]):[];
const totalEvents=allEvents.length;
const totalPhotos=allEvents.reduce((sum,ev)=>sum+(ev.photos?ev.photos.length:0),0);
const featuredItems=allEvents.filter(ev=>ev.featured&&ev.photos&&ev.photos.length).map(ev=>{
  const idx=typeof ev.featuredPhotoIndex==='number'&&ev.photos[ev.featuredPhotoIndex]?ev.featuredPhotoIndex:0;
  return {ev,photo:ev.photos[idx]};
});
const timelinePhotos=allEvents.flatMap(ev=>(ev.photos||[]).map(photo=>({ev,photo})));
const formatDate=d=>d.replace(/-/g,'.');
const renderFeaturedGrid=()=>`<div class="bootcamp-featured-grid" id="bootcamp-featured">${featuredItems.map((item,i)=>`<article class="bootcamp-card"><button type="button" class="bootcamp-thumb" data-bootcamp-view="featured" data-bootcamp-index="${i}" aria-label="放大查看 ${item.ev.date} ${item.ev.title}"><img src="${item.photo.src}" width="${item.photo.width}" height="${item.photo.height}" loading="lazy" alt="${item.photo.alt}"><span class="bootcamp-zoom" aria-hidden="true">查看大图 ↗</span></button><div class="bootcamp-card-meta"><time datetime="${item.ev.date}">${formatDate(item.ev.date)}</time><h3>${item.ev.title}</h3></div></article>`).join('')}</div>`;
let timelinePhotoCursor=0;
const renderTimeline=()=>`<div class="bootcamp-timeline" id="bootcamp-timeline">${activeYears.map(y=>`<div class="bootcamp-year-block">${y.groups.map((g,gi)=>`<div class="bootcamp-group"><div class="bootcamp-group-head"><span class="bootcamp-group-num">${String(gi+1).padStart(2,'0')}</span><h4>${g.title}</h4></div><ol class="bootcamp-events">${g.events.map(ev=>{
  const hasPhotos=ev.photos&&ev.photos.length>0;
  const isPair=hasPhotos&&ev.photos.length>1;
  const photosHtml=hasPhotos?`<div class="bootcamp-event-photos${isPair?' is-pair':''}">${ev.photos.map(p=>{const idx=timelinePhotoCursor++;return `<button type="button" class="bootcamp-thumb" data-bootcamp-view="timeline" data-bootcamp-index="${idx}" aria-label="放大查看 ${ev.date} ${ev.title}"><img src="${p.src}" width="${p.width}" height="${p.height}" loading="lazy" alt="${p.alt}"><span class="bootcamp-zoom" aria-hidden="true">查看大图 ↗</span></button>`;}).join('')}</div>`:'';
  return `<li class="bootcamp-event${hasPhotos?'':' is-text-only'}"><div class="bootcamp-event-head"><time datetime="${ev.date}">${formatDate(ev.date)}</time><h5>${ev.title}</h5></div>${photosHtml}</li>`;
}).join('')}</ol></div>`).join('')}</div>`).join('')}</div>`;
const renderBootcampSection=()=>bc.title?`<section id="bootcamp" class="bootcamp-band"><div class="wrap bootcamp-wrap"><div class="bootcamp-header"><div class="eyebrow">${bc.eyebrow}</div><h2><a class="section-title-link" href="bootcamp.html">${bc.title} <span aria-hidden="true">→</span></a></h2><p class="bootcamp-lead">${bc.lead}</p><div class="bootcamp-intro">${bc.paragraphs.map(p=>`<p>${p}</p>`).join('')}</div><p class="bootcamp-stats">${primaryYear?primaryYear.year:2026} 年度实践记录 ｜ ${totalEvents} 场授课与分享 ｜ ${totalPhotos} 张现场影像</p></div><div class="bootcamp-bar"><h3 class="bootcamp-year-title">${primaryYear?primaryYear.label:'2026 · 实践足迹'}</h3><button type="button" class="bootcamp-toggle" aria-expanded="false" aria-controls="bootcamp-stage">展开${primaryYear?primaryYear.year:2026}年全部${totalEvents}场实践足迹 ↓</button></div><div id="bootcamp-stage">${renderFeaturedGrid()}</div><div class="bootcamp-footer"><blockquote class="bootcamp-quote">${bc.quote}</blockquote><a class="book-button" href="${bc.ctaHref}">${bc.ctaText}</a></div></div></section>`:'';
const renderBookNav=()=>(b.navLinks||[]).length?`<nav class="book-quick-nav" aria-label="图书与专题导航"><div class="wrap book-quick-grid">${b.navLinks.map(n=>`<a class="book-quick-item" href="${n.href}"${n.external?' target="_blank" rel="noopener noreferrer"':''}><strong>${n.label} <span aria-hidden="true">${n.external?'↗':'→'}</span></strong><small>${n.sub}</small></a>`).join('')}</div></nav>`:'';

bookMain.innerHTML=`
<section class="wrap book-hero">
  <div class="book-cover"><img src="assets/book/cover.png" width="662" height="993" alt="《AI进化十步法》出版社定稿封面"></div>
  <div class="book-opening"><div class="eyebrow">FROM IDEAS TO ACTION</div><h1>${b.title}</h1><p class="book-subtitle">${b.subtitle}</p><p class="book-byline">${b.authors} 著 <span>／</span> ${b.publisher}</p><h2>${b.positioning}</h2><p class="book-lead">${b.teaser}</p><div class="book-actions"><a class="book-button book-button-primary" href="#bootcamp">AI进化实战训练营 ↓</a><a class="book-button book-button-secondary" href="#introduction">了解这本书 ↓</a><a class="link" href="book-story.html">读本书背后的故事 →</a><a class="link" href="#purchase">出版社商城购书 ↗</a></div></div>
</section>
${renderBookNav()}
<section id="introduction" class="wrap book-section"><div class="book-section-label"><div class="eyebrow">ABOUT THE BOOK</div><h2><a class="section-title-link" href="book-intro.html">从一个真实问题开始。 <span aria-hidden="true">→</span></a></h2></div><div class="book-reading">${b.intro.map(p=>`<p>${p}</p>`).join('')}<button class="copy-intro" type="button">复制本书简介</button><span id="copy-status" role="status" aria-live="polite"></span></div></section>
${renderBootcampSection()}
<section id="qiao-science-lab" class="book-lab-band">
  <div class="wrap book-lab">
    <div class="book-lab-text">
      <div class="eyebrow">AI进化实践 · 亲子共同成长</div>
      <h2><a class="section-title-link" href="https://qiaosciencelab.pages.dev/" target="_blank" rel="noopener noreferrer">小乔科学探索馆 <span aria-hidden="true">↗</span></a></h2>
      <p class="book-lab-subtitle">在AI时代，父母和孩子都是学习者。</p>
      <p>孩子的每一个“为什么”，都可能成为一次家庭共同学习的起点。</p>
      <p>《AI进化十步法》倡导在实践中学习，在行动中进化。小乔科学探索馆，正是这一理念在家庭教育场景中的一次探索与实践。</p>
      <p>借助AI的力量，家长可以和孩子一起提出问题、查找资料、设计实验、动手验证、分享发现。在这个过程中，孩子保持好奇心，培养独立思考和动手能力；父母也在陪伴中更新知识，学习新的工具，重新认识世界。</p>
      <p>我们希望通过这一实践，邀请更多家长参与进来，从一个科学问题、一次家庭实验开始，开启属于自己家庭的AI学习之旅。</p>
      <blockquote class="book-lab-quote">最好的陪伴，是一起探索、一起实践、一起成长。</blockquote>
      <a class="book-button" href="https://qiaosciencelab.pages.dev/" target="_blank" rel="noopener noreferrer">进入小乔科学探索馆 ↗</a>
    </div>
    <figure class="book-lab-visual">
      <a href="https://qiaosciencelab.pages.dev/" target="_blank" rel="noopener noreferrer" aria-label="前往小乔科学探索馆独立网站">
        <img src="assets/book/qiao-science-lab-cover.jpg" loading="lazy" alt="小乔科学探索馆科学探索主题画面：摩天轮与波浪线">
      </a>
      <figcaption>小乔科学探索馆 · 从生活中的“为什么”出发</figcaption>
    </figure>
  </div>
</section>
<section class="book-path-band" id="path"><div class="wrap book-section"><div class="book-section-label"><div class="eyebrow">TEN STEPS OF GROWTH</div><h2><a class="section-title-link section-title-link-light" href="methodology.html#steps">十步，走向持续成长。 <span aria-hidden="true">→</span></a></h2><p>从认知与工具出发，逐步走向能力、价值与影响力的成长。</p></div><ol class="book-steps">${b.steps.map((s,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span>${s}</li>`).join('')}</ol></div></section>
<section id="framework" class="wrap book-framework"><div class="eyebrow">THREE PERSPECTIVES</div><h2><a class="section-title-link" href="methodology.html#layers">术 · 器 · 道 <span aria-hidden="true">→</span></a></h2><p class="framework-lead">以个人成长十步为主线，从任务完成与技术能力组合两个视角，进一步理解 AI 实践。</p><button class="framework-image" data-book-image="assets/book/framework.jpg" data-caption="术 · 器 · 道｜三个层面的十级台阶" aria-label="放大查看术器道框架图"><img src="assets/book/framework.jpg" loading="lazy" alt="术器道三个层面的十级台阶，文字内容见下方展开说明"><span>点击放大查看完整图 ↗</span></button><p class="framework-caption">${b.frameworkCaption}</p><div class="book-layers">${b.layers.map(l=>`<article><span class="layer-name">${l.name}</span><h3>${l.question}</h3><p>${l.text}</p><details><summary>查看十级台阶</summary><ol>${l.steps.map(s=>`<li>${s}</li>`).join('')}</ol></details></article>`).join('')}</div><p class="framework-note">${b.frameworkNote}</p></section>
<section id="story" class="book-story-band"><article class="wrap book-story"><div class="eyebrow">THE STORY BEHIND THE BOOK</div><h2><a class="section-title-link" href="book-story.html">本书背后的故事 <span aria-hidden="true">→</span></a></h2>${b.story.map((p,i)=>`<p${i===0?' class="story-first"':''}>${p}</p>`).join('')}<div class="book-closing"><p>${b.closing}</p><p>${b.signature}</p></div></article></section>
<section id="book-photos" class="wrap book-photos"><div class="eyebrow">THE BOOK IN PRINT</div><h2><a class="section-title-link" href="book-intro.html#photos">翻开一本书，开始自己的实践。 <span aria-hidden="true">→</span></a></h2><div class="book-photo-grid">${(b.printPhotos||[]).map(p=>`<figure><button data-book-image="${p.src}" data-caption="${p.label}" aria-label="放大查看${p.label}"><img loading="lazy" src="${p.src}" alt="${p.alt}"></button><figcaption>${p.label} · 点击查看大图</figcaption></figure>`).join('')}</div><a class="link" href="index.html#home">返回岭南数字论坛 ↗</a></section>
<section id="purchase" class="book-purchase-band"><div class="wrap book-purchase"><div><div class="eyebrow">PUBLISHER’S BOOKSHOP</div><h2><a class="section-title-link" href="book-intro.html#purchase">从阅读，走向行动。 <span aria-hidden="true">→</span></a></h2><p>前往澳门科学出版社商城，了解并购买《AI进化十步法》。</p><a class="book-button" href="${b.purchase.url}" target="_blank" rel="noopener noreferrer">前往出版社商城 · ${b.purchase.edition} ↗</a><p class="purchase-note">点击链接或微信扫码进入商品页，按商城提示完成注册、登录及购买。<br>本二维码对应精装版，具体版本、价格及配送说明以商城页面为准。</p></div><figure><a href="${b.purchase.url}" target="_blank" rel="noopener noreferrer" aria-label="出版社商城购书二维码，点击进入精装版商品页"><img src="${b.purchase.qr}" width="170" height="161" alt="澳门科学出版社商城购书二维码"></a><figcaption>微信扫码进入出版社商城<br>也可点击二维码直接打开</figcaption></figure></div></section>`;
const d=document.querySelector('#book-image'),dImg=d.querySelector('img'),dCaption=d.querySelector('p'),dCounter=d.querySelector('.dialog-counter'),dPrev=d.querySelector('.dialog-nav.prev'),dNext=d.querySelector('.dialog-nav.next');
let galleryList=null,galleryIndex=0,lastTrigger=null,touchStartX=0;
const syncGalleryView=()=>{
  if(!galleryList)return;
  const item=galleryList[galleryIndex];
  dImg.src=item.photo.src;
  dImg.alt=item.photo.alt;
  dCaption.textContent=`${formatDate(item.ev.date)} · ${item.ev.title}`;
  dCounter.textContent=`${galleryIndex+1} / ${galleryList.length}`;
  dCounter.hidden=false;
  const hasMulti=galleryList.length>1;
  dPrev.hidden=!hasMulti;
  dNext.hidden=!hasMulti;
};
const stepGallery=delta=>{
  if(!galleryList||galleryList.length<2)return;
  galleryIndex=(galleryIndex+delta+galleryList.length)%galleryList.length;
  syncGalleryView();
};
const openSingleImage=el=>{
  galleryList=null;
  lastTrigger=el;
  dPrev.hidden=true;
  dNext.hidden=true;
  dCounter.hidden=true;
  dImg.src=el.dataset.bookImage;
  dImg.alt=el.dataset.caption;
  dCaption.textContent=el.dataset.caption;
  d.showModal();
};
const openBootcampImage=el=>{
  const view=el.dataset.bootcampView;
  const idx=Number(el.dataset.bootcampIndex)||0;
  lastTrigger=el;
  galleryList=view==='timeline'?timelinePhotos:featuredItems;
  galleryIndex=Math.max(0,Math.min(idx,galleryList.length-1));
  syncGalleryView();
  d.showModal();
};
document.querySelectorAll('[data-book-image]').forEach(el=>{el.onclick=()=>openSingleImage(el)});
const bindBootcampThumbs=()=>{
  document.querySelectorAll('[data-bootcamp-index]').forEach(el=>{el.onclick=()=>openBootcampImage(el)});
};
bindBootcampThumbs();
dPrev.onclick=e=>{e.stopPropagation();stepGallery(-1)};
dNext.onclick=e=>{e.stopPropagation();stepGallery(1)};
d.addEventListener('keydown',e=>{
  if(!galleryList)return;
  if(e.key==='ArrowLeft'){e.preventDefault();stepGallery(-1)}
  else if(e.key==='ArrowRight'){e.preventDefault();stepGallery(1)}
});
d.addEventListener('touchstart',e=>{if(e.touches.length===1)touchStartX=e.touches[0].clientX},{passive:true});
d.addEventListener('touchend',e=>{
  if(!galleryList||e.changedTouches.length!==1)return;
  const dx=e.changedTouches[0].clientX-touchStartX;
  if(Math.abs(dx)>45)stepGallery(dx>0?-1:1);
});
d.addEventListener('close',()=>{
  if(lastTrigger&&typeof lastTrigger.focus==='function'&&document.contains(lastTrigger))lastTrigger.focus();
  lastTrigger=null;
});
d.querySelector('.close').onclick=()=>d.close();
d.onclick=e=>{if(e.target===d)d.close()};
const toggleBtn=document.querySelector('.bootcamp-toggle'),stage=document.querySelector('#bootcamp-stage');
if(toggleBtn&&stage){
  let expanded=false;
  toggleBtn.onclick=()=>{
    expanded=!expanded;
    timelinePhotoCursor=0;
    stage.innerHTML=expanded?renderTimeline():renderFeaturedGrid();
    bindBootcampThumbs();
    toggleBtn.setAttribute('aria-expanded',String(expanded));
    const yr=primaryYear?primaryYear.year:2026;
    toggleBtn.textContent=expanded?`收起${yr}年实践足迹 ↑`:`展开${yr}年全部${totalEvents}场实践足迹 ↓`;
    if(!expanded)toggleBtn.focus();
  };
}
if(location.hash){
  const target=document.querySelector(location.hash);
  if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'auto'}));
}
document.querySelector('.copy-intro').onclick=async()=>{
 const text=`《${b.title}：${b.subtitle}》\n${b.authors} 著｜${b.publisher}\n\n${b.intro.join('\n\n')}`;
 const status=document.querySelector('#copy-status');
 try{await navigator.clipboard.writeText(text);status.textContent='已复制，可以直接转发。'}catch{status.textContent='暂时无法自动复制，请选中上方简介文字复制。'}
};
