const homepageLabels = [
  'home', 'weeks', 'knowledge', 'subtitle',
  'featured', 'open', 'skip', 'language', 'search', 'documentation'
];
const homepageTranslations = {
  en: ['Home','Weekly analyses','Knowledge Base','How to create, discover and buy tokens on EscapeHub.','Featured Escape File','Open file','Skip to archive','Language','Search files','Official EscapeHub documentation'],
  de: ['Start','Wochenanalysen','Wissensdatenbank','Token erstellen, entdecken und kaufen auf EscapeHub.','Escape File im Fokus','Zum File','Zum Archiv springen','Sprache','Files suchen','Offizielle EscapeHub-Dokumentation (Englisch)'],
  es: ['Inicio','Análisis semanales','Base de conocimientos','Cómo crear, descubrir y comprar tokens en EscapeHub.','Escape File destacado','Abrir archivo','Ir al archivo','Idioma','Buscar archivos','Documentación oficial de EscapeHub (en inglés)'],
  fr: ['Accueil','Analyses hebdomadaires','Base de connaissances','Comment créer, découvrir et acheter des jetons sur EscapeHub.','Dossier à la une','Ouvrir le dossier','Accéder aux archives','Langue','Rechercher un dossier','Documentation officielle d’EscapeHub (en anglais)'],
  pt: ['Início','Análises semanais','Base de conhecimento','Como criar, descobrir e comprar tokens na EscapeHub.','Escape File em destaque','Abrir arquivo','Ir ao arquivo','Idioma','Buscar arquivos','Documentação oficial da EscapeHub (em inglês)'],
  tr: ['Ana sayfa','Haftalık analizler','Bilgi bankası','EscapeHub’da token oluşturma, keşfetme ve satın alma.','Öne çıkan Escape File','Dosyayı aç','Arşive git','Dil','Dosya ara','Resmî EscapeHub belgeleri (İngilizce)'],
  ru: ['Главная','Обзоры недели','База знаний','Как создавать, находить и покупать токены на EscapeHub.','Избранный выпуск','Открыть выпуск','Перейти к архиву','Язык','Поиск выпусков','Официальная документация EscapeHub (на английском)'],
  'zh-CN': ['首页','每周分析','知识库','了解如何在 EscapeHub 创建、发现和购买代币。','精选 Escape File','打开档案','跳至档案','语言','搜索档案','EscapeHub 官方文档（英文）'],
  ja: ['ホーム','週間分析','ナレッジベース','EscapeHub でトークンを作成・発見・購入する方法。','注目の Escape File','ファイルを開く','アーカイブへ移動','言語','ファイルを検索','EscapeHub 公式ドキュメント（英語）'],
  ko: ['홈','주간 분석','지식 베이스','EscapeHub에서 토큰을 만들고, 찾고, 구매하는 방법.','추천 Escape File','파일 열기','아카이브로 이동','언어','파일 검색','EscapeHub 공식 문서 (영어)']
};

const frontNavigationCopy = {
  en: ['New here? Start here', 'Read the latest File', 'Latest weekly article', 'This week’s Files cover {topic}.'],
  de: ['Neu hier? Hier starten', 'Neuestes File lesen', 'Neuester Wochenartikel', 'Die Files dieser Woche erklären das Thema „{topic}“.'],
  es: ['¿Es tu primera visita? Empieza aquí', 'Lee el File más reciente', 'Último artículo semanal', 'Los Files de la semana tratan el tema «{topic}».'],
  fr: ['Première visite ? Commencez ici', 'Lire le dernier File', 'Dernier article de la semaine', 'Les Files de la semaine explorent le thème « {topic} ».'],
  pt: ['Novo por aqui? Comece aqui', 'Leia o File mais recente', 'Artigo semanal mais recente', 'Os Files da semana exploram o tema “{topic}”.'],
  tr: ['Burada yeni misiniz? Buradan başlayın', 'En yeni File’ı okuyun', 'Son haftalık makale', 'Haftanın Files konusu: {topic}.'],
  ru: ['Впервые здесь? Начните отсюда', 'Читать последний File', 'Последняя статья недели', 'Выпуски этой недели посвящены теме «{topic}».'],
  'zh-CN': ['第一次来？从这里开始', '阅读最新一期', '最新周刊文章', '本周各期围绕“{topic}”展开。'],
  ja: ['初めての方はこちら', '最新のFileを読む', '最新の週次記事', '今週のFileでは「{topic}」を取り上げます。'],
  ko: ['처음이라면 여기서 시작하세요', '최신 File 읽기', '최신 주간 기사', '이번 주 File은 ‘{topic}’을 주제로 다룹니다.']
};

const featureFiles = files.filter(file => file.status === 'published')
  .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
  .slice(0, 3);
let featureIndex = 0;
let homepageLanguage = 'en';
const languagePicker = document.querySelector('#language');
const backToTop = document.querySelector('#backToTop');
const pageStart = document.querySelector('#start');
const navToggle = document.querySelector('#navToggle');
const navLabels = {
  en: ['Menu', 'Navigation'], de: ['Menü', 'Navigation'], es: ['Menú', 'Navegación'],
  fr: ['Menu', 'Navigation'], pt: ['Menu', 'Navegação'], tr: ['Menü', 'Gezinme'],
  ru: ['Меню', 'Навигация'], 'zh-CN': ['菜单', '导航'],
  ja: ['メニュー', 'ナビゲーション'], ko: ['메뉴', '탐색']
};

function setNavigationOpen(open) {
  navToggle.setAttribute('aria-expanded', String(open));
}

navToggle.addEventListener('click', () => {
  setNavigationOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  const links = document.querySelector('#navLinks');
  if (navToggle.getAttribute('aria-expanded') !== 'true' || navToggle.contains(event.target)) return;
  if (!links.contains(event.target) || event.target.closest('a')) {
    if (links.contains(document.activeElement)) navToggle.focus({preventScroll:true});
    setNavigationOpen(false);
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setNavigationOpen(false);
    if (navToggle.offsetWidth) navToggle.focus({preventScroll:true});
  }
});
matchMedia('(max-width:767px) and (orientation:portrait)').addEventListener('change', () => setNavigationOpen(false));
const backToTopLabels = {
  en: 'Back to top',
  de: 'Nach oben',
  es: 'Volver arriba',
  fr: 'Retour en haut',
  pt: 'Voltar ao topo',
  tr: 'Başa dön',
  ru: 'Наверх',
  'zh-CN': '返回顶部',
  ja: 'ページの先頭へ',
  ko: '맨 위로'
};
const backToTopThreshold = 160;
let previousScrollTop = Math.max(0, window.scrollY);

window.addEventListener('scroll', () => {
  const scrollTop = Math.max(0, window.scrollY);
  if (scrollTop <= backToTopThreshold || scrollTop > previousScrollTop) {
    backToTop.hidden = true;
  } else if (scrollTop < previousScrollTop) {
    backToTop.hidden = false;
  }
  previousScrollTop = scrollTop;
}, {passive:true});

backToTop.addEventListener('click', () => {
  if (location.hash && location.hash !== '#start' && location.hash !== '#library' && !fileAtHash()) {
    history.replaceState(history.state, '', '#start');
    updateViewFromUrl();
  }
  pageStart.focus({preventScroll:true});
  window.scrollTo({top:0});
});

const featureCard = document.querySelector('#featured');
const firstFeatureSlide = featureCard.querySelector('.featured-slide');
const featureTemplate = firstFeatureSlide.cloneNode(true);
const featureSlides = featureFiles.map((file, index) => {
  const slide = index === 0 ? firstFeatureSlide : featureTemplate.cloneNode(true);
  const image = slide.querySelector('img');
  if (index !== 0) {
    image.removeAttribute('fetchpriority');
    featureCard.append(slide);
  }
  if (file.cover) image.src = fileThumbnail(file);
  else image.remove();
  const title = slide.querySelector('h2');
  title.id = 'featuredTitle-' + file.id;
  slide.href = '#file-' + file.id;
  slide.dataset.open = file.id;
  slide.setAttribute('aria-labelledby', title.id);
  return slide;
});

function renderFeatureText() {
  for (const [index, file] of featureFiles.entries()) {
    const slide = featureSlides[index];
    const localized = fileText(file, homepageLanguage);
    const title = slide.querySelector('h2');
    const summary = slide.querySelector('p');
    title.textContent = '#' + file.id + ' – ' + localized.title;
    summary.textContent = localized.topic;
    title.lang = summary.lang = homepageLanguage;
    if (!file.cover) slide.querySelector('.featured-cover').innerHTML = poster(file);
  }
}

const featurePages = document.querySelector('#featurePages');

function setFeature(index) {
  featureIndex = index;
  featureCard.querySelectorAll('.featured-slide').forEach((slide, page) => {
    slide.inert = page !== index;
  });
  featureCard.setAttribute('aria-labelledby', featureSlides[index].querySelector('h2').id);
  for (const [page, control] of [...featurePages.children].entries()) {
    control.setAttribute('aria-pressed', String(page === index));
    control.setAttribute('aria-label', strings().file + ' ' + featureFiles[page].id);
  }
}

for (const [index, file] of featureFiles.entries()) {
  const control = document.createElement('button');
  control.type = 'button';
  control.setAttribute('aria-label', 'File ' + file.id);
  control.addEventListener('click', () => {
    slideToFeature(index, index > featureIndex ? 1 : -1);
    scheduleFeatureRotation();
  });
  featurePages.append(control);
}

const featureMotion = matchMedia('(prefers-reduced-motion: reduce)');
const featureReader = document.querySelector('#reader');
const featureDelay = 8000;
let featureInView = false;
let featureHovered = false;
let featureTimer;
let touchStart;
let suppressSwipeClick = false;
let featureAnimations = [];

function resetFeatureSlides() {
  for (const animation of featureAnimations) animation.cancel();
  featureAnimations = [];
  for (const [index, slide] of featureSlides.entries()) {
    slide.classList.toggle('is-visible', index === featureIndex);
    slide.style.transform = '';
  }
}

function adjacentFeature(direction) {
  return (featureIndex + direction + featureFiles.length) % featureFiles.length;
}

function animateFeatureSlides(outgoing, incoming, endOffset, incomingEndOffset) {
  const options = {duration:320, easing:'cubic-bezier(.22,.61,.36,1)', fill:'forwards'};
  const animations = [
    outgoing.animate([{transform:outgoing.style.transform || 'translateX(0)'}, {transform:endOffset}], options),
    incoming.animate([{transform:incoming.style.transform}, {transform:incomingEndOffset}], options)
  ];
  featureAnimations = animations;
  animations[0].onfinish = () => {
    if (featureAnimations === animations) resetFeatureSlides();
  };
}

function slideToFeature(index, direction, fromDrag = false) {
  if (index === featureIndex) return;
  if (!fromDrag) resetFeatureSlides();
  const outgoing = featureSlides[featureIndex];
  const incoming = featureSlides[index];
  setFeature(index);
  if (featureMotion.matches) {
    resetFeatureSlides();
    return;
  }
  incoming.classList.add('is-visible');
  if (!fromDrag) incoming.style.transform = `translateX(${direction * 100}%)`;
  animateFeatureSlides(outgoing, incoming, `translateX(${-direction * 100}%)`, 'translateX(0)');
}

function moveFeatureSlides(dx) {
  const direction = dx < 0 ? 1 : -1;
  const offset = Math.max(-featureCard.clientWidth, Math.min(dx, featureCard.clientWidth));
  resetFeatureSlides();
  const incoming = featureSlides[adjacentFeature(direction)];
  incoming.classList.add('is-visible');
  incoming.style.transform = `translateX(calc(${direction * 100}% + ${offset}px))`;
  featureSlides[featureIndex].style.transform = `translateX(${offset}px)`;
  return direction;
}

function finishFeatureTouch(event, cancelled = false) {
  if (event.pointerId !== touchStart?.id) return;
  const {x, y, direction} = touchStart;
  touchStart = undefined;
  const dx = event.clientX - x;
  const dy = event.clientY - y;
  if (!cancelled && Math.abs(dx) >= 45 && Math.abs(dx) > 1.35 * Math.abs(dy)) {
    const nextDirection = featureMotion.matches ? (dx < 0 ? 1 : -1) : moveFeatureSlides(dx);
    slideToFeature(adjacentFeature(nextDirection), nextDirection, !featureMotion.matches);
    suppressSwipeClick = true;
  } else if (direction && !featureMotion.matches) {
    animateFeatureSlides(
      featureSlides[featureIndex], featureSlides[adjacentFeature(direction)],
      'translateX(0)', `translateX(${direction * 100}%)`
    );
    suppressSwipeClick = true;
  } else {
    resetFeatureSlides();
  }
  scheduleFeatureRotation();
}

function scheduleFeatureRotation() {
  clearTimeout(featureTimer);
  const focus = document.activeElement;
  if (featureMotion.matches || !featureInView || featureHovered || touchStart || document.hidden ||
      featureReader.open || featureFiles.length < 2 ||
      featureCard.contains(focus) || featurePages.contains(focus)) return;
  featureTimer = setTimeout(() => {
    slideToFeature(adjacentFeature(1), 1);
    scheduleFeatureRotation();
  }, featureDelay);
}

for (const area of [featureCard, featurePages]) {
  area.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    featureHovered = true;
    scheduleFeatureRotation();
  });
  area.addEventListener('pointerleave', () => {
    featureHovered = false;
    scheduleFeatureRotation();
  });
  area.addEventListener('focusin', scheduleFeatureRotation);
  area.addEventListener('focusout', () => queueMicrotask(scheduleFeatureRotation));
}

featureCard.addEventListener('pointerdown', event => {
  if (!event.isPrimary) return;
  suppressSwipeClick = false;
  if (event.pointerType !== 'touch' || featureFiles.length < 2) return;
  resetFeatureSlides();
  touchStart = {id:event.pointerId, x:event.clientX, y:event.clientY};
  scheduleFeatureRotation();
});

featureCard.addEventListener('pointermove', event => {
  if (event.pointerId !== touchStart?.id || featureMotion.matches) return;
  const dx = event.clientX - touchStart.x;
  const dy = event.clientY - touchStart.y;
  if (touchStart.direction || Math.abs(dx) >= 8 && Math.abs(dx) > 1.35 * Math.abs(dy)) {
    touchStart.direction = moveFeatureSlides(dx);
  }
});

featureCard.addEventListener('pointerup', finishFeatureTouch);
featureCard.addEventListener('pointercancel', event => finishFeatureTouch(event, true));

featureCard.addEventListener('click', event => {
  if (!suppressSwipeClick || event.detail === 0) return;
  suppressSwipeClick = false;
  event.preventDefault();
  event.stopPropagation();
}, {capture:true});

featureMotion.addEventListener('change', () => {
  touchStart = undefined;
  resetFeatureSlides();
  scheduleFeatureRotation();
});
document.addEventListener('visibilitychange', scheduleFeatureRotation);
new MutationObserver(scheduleFeatureRotation)
  .observe(featureReader, {attributes:true, attributeFilter:['open']});
new IntersectionObserver(([entry]) => {
  featureInView = entry.isIntersecting && entry.intersectionRatio >= 0.5;
  scheduleFeatureRotation();
}, {threshold:0.5}).observe(featureCard);

const aboutTranslations = {
  "de": {
    "aboutLabel": "Über das Archiv",
    "aboutTitle": "Weniger Lärm.",
    "aboutAccent": "Mehr Durchblick.",
    "aboutIntro": "The Escape Files ist eine unabhängige Reihe von Tankothek. Kurze Erklärungen und Bilder zeigen, welche Ideen hinter EscapeHub stecken und wie die Plattform funktioniert.",
    "aboutArchive": "Das Archiv enthält Originalausgaben und Zusammenfassungen. Einzelne Angaben können sich seit der Veröffentlichung geändert haben. Aktuelle offizielle Informationen findest du bei EscapeHub.",
    "aboutLink": "Zu EscapeHub ↗",
    "footerNote": "Unabhängiges Archiv von Tankothek",
    "footerBack": "Zurück zum Archiv ↑",
    "footerVisits": "Seitenbesuche"
  },
  "es": {
    "aboutLabel": "Sobre el archivo",
    "aboutTitle": "Menos ruido.",
    "aboutAccent": "Más claridad.",
    "aboutIntro": "The Escape Files es una serie editorial independiente de Tankothek que explica las ideas y el funcionamiento de EscapeHub con textos breves e historias visuales.",
    "aboutArchive": "El archivo reúne ediciones originales y resúmenes. Algunos detalles pueden haber cambiado desde su publicación. Consulta EscapeHub para obtener información oficial actualizada.",
    "aboutLink": "Visitar EscapeHub ↗",
    "footerNote": "Archivo independiente de Tankothek",
    "footerBack": "Volver al archivo ↑",
    "footerVisits": "Visitas a la página"
  },
  "fr": {
    "aboutLabel": "À propos des archives",
    "aboutTitle": "Moins de bruit.",
    "aboutAccent": "Plus de clarté.",
    "aboutIntro": "The Escape Files est une série éditoriale indépendante de Tankothek. Des explications courtes et des récits en images présentent les idées et le fonctionnement d’EscapeHub.",
    "aboutArchive": "Les archives réunissent des éditions originales et des résumés. Certains détails peuvent avoir changé depuis leur publication. Consultez EscapeHub pour obtenir les informations officielles à jour.",
    "aboutLink": "Consulter EscapeHub ↗",
    "footerNote": "Archives indépendantes de Tankothek",
    "footerBack": "Retour aux archives ↑",
    "footerVisits": "Visites de la page"
  },
  "pt": {
    "aboutLabel": "Sobre o acervo",
    "aboutTitle": "Menos ruído.",
    "aboutAccent": "Mais clareza.",
    "aboutIntro": "The Escape Files é uma série editorial independente da Tankothek. Explicações breves e histórias visuais mostram as ideias por trás da EscapeHub e como a plataforma funciona.",
    "aboutArchive": "O acervo reúne edições originais e resumos. Alguns detalhes podem ter mudado desde a publicação. Consulte a EscapeHub para obter informações oficiais atualizadas.",
    "aboutLink": "Visitar a EscapeHub ↗",
    "footerNote": "Acervo independente da Tankothek",
    "footerBack": "Voltar ao acervo ↑",
    "footerVisits": "Visitas à página"
  },
  "tr": {
    "aboutLabel": "Arşiv hakkında",
    "aboutTitle": "Daha az gürültü.",
    "aboutAccent": "Daha çok anlayış.",
    "aboutIntro": "The Escape Files, Tankothek’in bağımsız yayın dizisidir. Kısa açıklamalar ve görsel anlatımlar, EscapeHub’ın ardındaki fikirleri ve platformun nasıl çalıştığını gösterir.",
    "aboutArchive": "Arşiv, özgün sayıları ve özetleri bir araya getirir. Bazı ayrıntılar yayımlandıktan sonra değişmiş olabilir. Güncel resmî bilgiler için EscapeHub’a bakın.",
    "aboutLink": "EscapeHub’ı ziyaret edin ↗",
    "footerNote": "Tankothek’in bağımsız arşivi",
    "footerBack": "Arşive dön ↑",
    "footerVisits": "Sayfa ziyaretleri"
  },
  "ru": {
    "aboutLabel": "Об архиве",
    "aboutTitle": "Меньше шума.",
    "aboutAccent": "Больше ясности.",
    "aboutIntro": "The Escape Files — независимая серия Tankothek. Краткие объяснения и иллюстрации показывают, какие идеи лежат в основе EscapeHub и как работает платформа.",
    "aboutArchive": "В архиве собраны оригинальные выпуски и краткие пересказы. Некоторые детали могли измениться после публикации. Актуальная официальная информация доступна на сайте EscapeHub.",
    "aboutLink": "Перейти на сайт EscapeHub ↗",
    "footerNote": "Независимый архив Tankothek",
    "footerBack": "Вернуться к архиву ↑",
    "footerVisits": "Посещения страницы"
  },
  "zh-CN": {
    "aboutLabel": "关于档案",
    "aboutTitle": "少一点喧嚣。",
    "aboutAccent": "多一点理解。",
    "aboutIntro": "The Escape Files 是 Tankothek 的独立编辑系列，通过简明的解说和图文故事介绍 EscapeHub 背后的理念及其运作方式。",
    "aboutArchive": "档案收录了原版内容及摘要。部分细节可能在发布后有所变动。最新官方信息请查阅 EscapeHub。",
    "aboutLink": "访问 EscapeHub ↗",
    "footerNote": "Tankothek 独立档案",
    "footerBack": "返回档案 ↑",
    "footerVisits": "页面访问次数"
  },
  "ja": {
    "aboutLabel": "アーカイブについて",
    "aboutTitle": "雑音を減らし、",
    "aboutAccent": "理解を深める。",
    "aboutIntro": "The Escape Files は Tankothek が独自に制作する連載です。短い解説と画像を通じて、EscapeHub の背景にある考え方や仕組みを紹介します。",
    "aboutArchive": "アーカイブには、オリジナル記事と要約を収録しています。公開後に内容が変更されている場合があります。最新の公式情報は EscapeHub をご覧ください。",
    "aboutLink": "EscapeHub を見る ↗",
    "footerNote": "Tankothek の独立アーカイブ",
    "footerBack": "アーカイブに戻る ↑",
    "footerVisits": "ページ訪問数"
  },
  "ko": {
    "aboutLabel": "아카이브 소개",
    "aboutTitle": "소음은 줄이고,",
    "aboutAccent": "이해는 깊게.",
    "aboutIntro": "The Escape Files는 Tankothek의 독립 기획 시리즈입니다. 짧은 설명과 이미지로 EscapeHub의 배경과 작동 방식을 소개합니다.",
    "aboutArchive": "아카이브에는 원본과 요약이 담겨 있습니다. 게시 후 일부 내용이 달라졌을 수 있습니다. 최신 공식 정보는 EscapeHub에서 확인하세요.",
    "aboutLink": "EscapeHub 방문 ↗",
    "footerNote": "Tankothek의 독립 아카이브",
    "footerBack": "아카이브로 돌아가기 ↑",
    "footerVisits": "페이지 방문 수"
  }
};
const aboutNodes = [...document.querySelectorAll('[data-about]')]
  .map(node => ({ node, english: node.textContent }));

function renderFrontNavigation(language) {
  const [guide, latestFile, recap, intro] = frontNavigationCopy[language];
  $('#frontGuideLabel').textContent = guide;
  $('#frontFileLabel').textContent = latestFile;
  const file = featureFiles[0];
  const fileLink = $('#frontLatestFile');
  fileLink.hidden = !file;
  if (file) {
    fileLink.href = '#file-' + file.id;
    fileLink.dataset.open = file.id;
  }

  const card = $('#frontLatestArticle');
  const latest = Object.entries(WEEKS).reverse().find(([, week]) => weeklyArticle(week).url);
  card.hidden = !latest;
  if (!latest) return;
  const [week, details] = latest;
  const article = weeklyArticle(details);
  const title = weekTitle(Number(week));
  card.innerHTML = `<a href="${escapeHTML(article.url)}">
    ${article.cover ? `<img src="${escapeHTML(article.cover)}" alt="" loading="lazy" decoding="async">` : ''}
    <div>
      <span class="front-recap-label">${escapeHTML(recap)} · ${escapeHTML(strings().week)} ${weekNumber(week)}</span>
      <h2 lang="${escapeHTML(article.lang)}">${escapeHTML(article.title)}</h2>
      <p>${escapeHTML(intro.replace('{topic}', title))}</p>
    </div>
    <span class="front-recap-arrow" aria-hidden="true">↗</span>
  </a>`;
}

function applyHomepageLanguage(code) {
  homepageLanguage = Object.hasOwn(homepageTranslations, code) ? code : 'en';
  document.documentElement.lang = homepageLanguage;
  languagePicker.value = homepageLanguage;
  const [menuLabel, navigationLabel] = navLabels[homepageLanguage];
  document.querySelector('#navToggleLabel').textContent = menuLabel;
  navToggle.closest('nav').setAttribute('aria-label', navigationLabel);
  const aboutCopy = aboutTranslations[homepageLanguage];
  for (const { node, english } of aboutNodes) {
    node.textContent = aboutCopy?.[node.dataset.about] ?? english;
  }
  const labels = Object.fromEntries(homepageLabels.map((key, index) => [key, homepageTranslations[homepageLanguage][index]]));
  for (const element of document.querySelectorAll('[data-label]')) {
    element.textContent = labels[element.dataset.label];
  }
  languagePicker.setAttribute('aria-label', labels.language);
  backToTop.title = backToTopLabels[homepageLanguage];
  backToTop.setAttribute('aria-label', backToTop.title);
  const search = document.querySelector('#search');
  search.placeholder = labels.search + '…';
  search.setAttribute('aria-label', labels.search);
  document.querySelector('#knowledge').lang = homepageLanguage;
  renderLearn(homepageLanguage);
  setArchiveLanguage(homepageLanguage);
  renderFrontNavigation(homepageLanguage);
  localizeSiteSearch(homepageLanguage);
  renderFeatureText();
  setFeature(featureIndex);
  resetFeatureSlides();
  scheduleFeatureRotation();
}

languagePicker.addEventListener('change', () => {
  applyHomepageLanguage(languagePicker.value);
  const url = new URL(location.href);
  url.searchParams.set('lang', homepageLanguage);
  history.replaceState(history.state, '', url);
  try { localStorage.setItem('tankothek-language', homepageLanguage); } catch {}
});

window.addEventListener('popstate', () => {
  const language = initialHomepageLanguage();
  if (language !== homepageLanguage) applyHomepageLanguage(language);
});
applyHomepageLanguage(initialHomepageLanguage());
updateViewFromUrl();
document.documentElement.classList.remove('preparing-language');
