const b=window.BOOK, bookMain=document.querySelector('#book-main');
bookMain.innerHTML=`
<section class="wrap book-hero">
  <div class="book-cover"><img src="assets/book/cover.png" width="662" height="993" alt="《AI进化十步法》出版社定稿封面"></div>
  <div class="book-opening"><div class="eyebrow">FROM IDEAS TO ACTION</div><h1>${b.title}</h1><p class="book-subtitle">${b.subtitle}</p><p class="book-byline">${b.authors} 著 <span>／</span> ${b.publisher}</p><h2>${b.positioning}</h2><p class="book-lead">${b.teaser}</p><div class="book-actions"><a class="book-button" href="#introduction">了解这本书 ↓</a><a class="link" href="#story">读本书背后的故事 ↗</a><a class="link" href="#purchase">出版社商城购书 ↗</a></div></div>
</section>
<nav class="book-sections" aria-label="书籍内容导航"><a href="#introduction">本书简介</a><a href="#qiao-science-lab">亲子共同成长</a><a href="#path">成长十步</a><a href="#framework">术 · 器 · 道</a><a href="#story">背后的故事</a><a href="#book-photos">封面与封底</a><a href="#purchase">购书入口</a></nav>
<section id="introduction" class="wrap book-section"><div class="book-section-label"><div class="eyebrow">ABOUT THE BOOK</div><h2>从一个真实问题开始。</h2></div><div class="book-reading">${b.intro.map(p=>`<p>${p}</p>`).join('')}<button class="copy-intro" type="button">复制本书简介</button><span id="copy-status" role="status" aria-live="polite"></span></div></section>
<section id="qiao-science-lab" class="book-lab-band">
  <div class="wrap book-lab">
    <div class="book-lab-text">
      <div class="eyebrow">AI进化实践 · 亲子共同成长</div>
      <h2>小乔科学探索馆</h2>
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
<section class="book-path-band" id="path"><div class="wrap book-section"><div class="book-section-label"><div class="eyebrow">TEN STEPS OF GROWTH</div><h2>十步，走向持续成长。</h2><p>从认知与工具出发，逐步走向能力、价值与影响力的成长。</p></div><ol class="book-steps">${b.steps.map((s,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span>${s}</li>`).join('')}</ol></div></section>
<section id="framework" class="wrap book-framework"><div class="eyebrow">THREE PERSPECTIVES</div><h2>术 · 器 · 道</h2><p class="framework-lead">以个人成长十步为主线，从任务完成与技术能力组合两个视角，进一步理解 AI 实践。</p><button class="framework-image" data-book-image="assets/book/framework.jpg" data-caption="术 · 器 · 道｜三个层面的十级台阶" aria-label="放大查看术器道框架图"><img src="assets/book/framework.jpg" loading="lazy" alt="术器道三个层面的十级台阶，文字内容见下方展开说明"><span>点击放大查看完整图 ↗</span></button><p class="framework-caption">${b.frameworkCaption}</p><div class="book-layers">${b.layers.map(l=>`<article><span class="layer-name">${l.name}</span><h3>${l.question}</h3><p>${l.text}</p><details><summary>查看十级台阶</summary><ol>${l.steps.map(s=>`<li>${s}</li>`).join('')}</ol></details></article>`).join('')}</div><p class="framework-note">${b.frameworkNote}</p></section>
<section id="story" class="book-story-band"><article class="wrap book-story"><div class="eyebrow">THE STORY BEHIND THE BOOK</div><h2>本书背后的故事</h2>${b.story.map((p,i)=>`<p${i===0?' class="story-first"':''}>${p}</p>`).join('')}<div class="book-closing"><p>${b.closing}</p><p>${b.signature}</p></div></article></section>
<section id="book-photos" class="wrap book-photos"><div class="eyebrow">THE BOOK IN PRINT</div><h2>翻开一本书，开始自己的实践。</h2><div class="book-photo-grid">${[['front-photo.jpg','封面实拍'],['back-photo.jpg','封底实拍']].map(([src,label])=>`<figure><button data-book-image="assets/book/${src}" data-caption="${label}" aria-label="放大查看${label}"><img loading="lazy" src="assets/book/${src}" alt="《AI进化十步法》${label}"></button><figcaption>${label} · 点击查看大图</figcaption></figure>`).join('')}</div><a class="link" href="index.html#home">返回岭南数字论坛 ↗</a></section>
<section id="purchase" class="book-purchase-band"><div class="wrap book-purchase"><div><div class="eyebrow">PUBLISHER’S BOOKSHOP</div><h2>从阅读，走向行动。</h2><p>前往澳门科学出版社商城，了解并购买《AI进化十步法》。</p><a class="book-button" href="${b.purchase.url}" target="_blank" rel="noopener noreferrer">前往出版社商城 · ${b.purchase.edition} ↗</a><p class="purchase-note">点击链接或微信扫码进入商品页，按商城提示完成注册、登录及购买。<br>本二维码对应精装版，具体版本、价格及配送说明以商城页面为准。</p></div><figure><a href="${b.purchase.url}" target="_blank" rel="noopener noreferrer" aria-label="出版社商城购书二维码，点击进入精装版商品页"><img src="${b.purchase.qr}" width="170" height="161" alt="澳门科学出版社商城购书二维码"></a><figcaption>微信扫码进入出版社商城<br>也可点击二维码直接打开</figcaption></figure></div></section>`;
const d=document.querySelector('#book-image');
document.querySelectorAll('[data-book-image]').forEach(el=>el.onclick=()=>{d.querySelector('img').src=el.dataset.bookImage;d.querySelector('img').alt=el.dataset.caption;d.querySelector('p').textContent=el.dataset.caption;d.showModal()});
d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
document.querySelector('.copy-intro').onclick=async()=>{
 const text=`《${b.title}：${b.subtitle}》\n${b.authors} 著｜${b.publisher}\n\n${b.intro.join('\n\n')}`;
 const status=document.querySelector('#copy-status');
 try{await navigator.clipboard.writeText(text);status.textContent='已复制，可以直接转发。'}catch{status.textContent='暂时无法自动复制，请选中上方简介文字复制。'}
};
