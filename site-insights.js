// Loaded after the homepage has selected the visitor's language and opened any deep link.
(() => {
  'use strict';
  const labels = {
    en: {
      settings:'Privacy & analytics', title:'Optional analytics', details:'Privacy details',
      no:'Decline', yes:'Allow', revoke:'Withdraw consent', keep:'Keep enabled',
      intro:'May Tankothek use Umami to see which Files, languages and quizzes are popular? Everything works if you decline.',
      data:'With your consent, Umami Software, Inc. (USA) processes visits, referring domains, device and browser language, site language, File actions, glossary use, article clicks and quiz scores. Your IP address helps estimate location and distinguish visits. Processing may take place in the US. The free plan retains analytics for six months.',
      control:'We send no search text or individual quiz answers. Your choice is saved on this device for 180 days. Change it at any time under Privacy & analytics in the footer. For privacy requests, contact Tankothek. You can also contact your data protection authority.'
    },
    de: {
      settings:'Datenschutz & Statistik', title:'Optionale Statistik', details:'Hinweise zum Datenschutz',
      no:'Ablehnen', yes:'Erlauben', revoke:'Widerrufen', keep:'Aktiv lassen',
      intro:'Darf Tankothek mit Umami auswerten, welche Files, Sprachen und Quizze beliebt sind? Auch ohne Zustimmung kannst du alles nutzen.',
      data:'Mit deiner Einwilligung verarbeitet Umami Software, Inc. (USA) Besuche, verweisende Domains, Gerät, Browser- und Seitensprache, Aktionen bei Files und Begriffen, Artikelklicks und Quizpunkte. Die IP-Adresse dient zur ungefähren Ortsbestimmung und Unterscheidung von Besuchen. Eine Verarbeitung in den USA ist möglich. Im Gratistarif bleiben Statistiken sechs Monate gespeichert.',
      control:'Suchtexte und einzelne Quizantworten werden nicht übermittelt. Deine Wahl wird 180 Tage auf diesem Gerät gespeichert. Du kannst sie unten unter „Datenschutz & Statistik“ jederzeit ändern oder widerrufen. Für Auskunft oder Löschung wende dich an Tankothek. Du kannst dich auch bei der Datenschutzbehörde beschweren.'
    },
    es: {
      settings:'Privacidad y estadísticas', title:'Estadísticas opcionales', details:'Información de privacidad',
      no:'Rechazar', yes:'Permitir', revoke:'Retirar permiso', keep:'Mantener',
      intro:'¿Permites que Tankothek use Umami para saber qué Files, idiomas y cuestionarios interesan más? Puedes usar todo aunque rechaces.',
      data:'Con tu permiso, Umami Software, Inc. (EE. UU.) procesa visitas, dominios de procedencia, dispositivo, idioma del navegador y del sitio, uso de Files y del glosario, clics en artículos y puntuaciones. La IP permite estimar la ubicación y distinguir visitas. Los datos pueden tratarse en EE. UU. El plan gratuito conserva las estadísticas seis meses.',
      control:'No enviamos búsquedas ni respuestas individuales. Tu elección se guarda 180 días en este dispositivo. Puedes cambiarla o revocarla en «Privacidad y estadísticas» al pie de página. Para ejercer tus derechos, contacta con Tankothek. También puedes reclamar ante la autoridad de protección de datos.'
    },
    fr: {
      settings:'Confidentialité et statistiques', title:'Statistiques facultatives', details:'Protection des données',
      no:'Refuser', yes:'Accepter', revoke:'Retirer l’accord', keep:'Garder actif',
      intro:'Autorisez-vous Tankothek à utiliser Umami pour savoir quels Files, langues et quiz vous intéressent ? Tout reste accessible en cas de refus.',
      data:'Avec votre accord, Umami Software, Inc. (États-Unis) analyse les visites, les domaines référents, l’appareil, la langue du navigateur et du site, les actions sur les Files et le glossaire, les clics sur les articles et les scores. L’adresse IP sert à estimer la localisation et à distinguer les visites. Le traitement peut avoir lieu aux États-Unis. L’offre gratuite conserve les statistiques six mois.',
      control:'Aucune recherche ni réponse individuelle au quiz n’est transmise. Votre choix est enregistré sur cet appareil pendant 180 jours. Vous pouvez le modifier ou retirer votre accord à tout moment en bas de page, dans « Confidentialité et statistiques ». Pour exercer vos droits, contactez Tankothek. Vous pouvez aussi saisir votre autorité de protection des données.'
    },
    pt: {
      settings:'Privacidade e estatísticas', title:'Estatísticas opcionais', details:'Detalhes de privacidade',
      no:'Recusar', yes:'Permitir', revoke:'Revogar', keep:'Manter ativo',
      intro:'A Tankothek pode usar o Umami para saber quais Files, idiomas e quizzes despertam mais interesse? Tudo funciona mesmo se você recusar.',
      data:'Com seu consentimento, a Umami Software, Inc. (EUA) processa visitas, domínios de origem, dispositivo, idiomas do navegador e do site, uso dos Files e do glossário, cliques em artigos e pontuação dos quizzes. O IP ajuda a estimar a localização e distinguir visitas. O tratamento pode ocorrer nos EUA. O plano gratuito guarda estatísticas por seis meses.',
      control:'Não enviamos pesquisas nem respostas individuais. Sua escolha fica neste dispositivo por 180 dias. Você pode alterá-la ou revogar o consentimento quando quiser em “Privacidade e estatísticas” no rodapé. Para exercer seus direitos, fale com a Tankothek. Você também pode recorrer à autoridade de proteção de dados.'
    },
    tr: {
      settings:'Gizlilik ve istatistikler', title:'İsteğe bağlı istatistikler', details:'Gizlilik bilgileri',
      no:'Reddet', yes:'İzin ver', revoke:'İzni geri çek', keep:'Açık tut',
      intro:'Tankothek hangi File içeriklerinin, dillerin ve testlerin ilgi gördüğünü Umami ile ölçebilir mi? Reddetsen de tüm özellikleri kullanabilirsin.',
      data:'İzin verirsen Umami Software, Inc. (ABD) ziyaretleri, yönlendiren alan adlarını, cihazı, tarayıcı ve site dilini, File ve sözlük kullanımını, makale tıklamalarını ve test puanlarını işler. IP adresi, yaklaşık konumu belirlemeye ve ziyaretleri ayırt etmeye yarar. Veriler ABD’de işlenebilir. Ücretsiz planda istatistikler altı ay tutulur.',
      control:'Arama metinleri ve tek tek test yanıtları gönderilmez. Tercihin bu cihazda 180 gün saklanır. Sayfanın altındaki “Gizlilik ve istatistikler” bölümünde kararını her zaman değiştirebilir veya iznini geri çekebilirsin. Hakların için Tankothek ile iletişime geçebilir, veri koruma kurumuna başvurabilirsin.'
    },
    ru: {
      settings:'Конфиденциальность и статистика', title:'Статистика по желанию', details:'Обработка данных',
      no:'Отклонить', yes:'Разрешить', revoke:'Отозвать согласие', keep:'Оставить',
      intro:'Можно ли Tankothek с помощью Umami узнать, какие Files, языки и викторины популярны? При отказе все функции останутся доступны.',
      data:'С вашего согласия Umami Software, Inc. (США) обрабатывает данные о посещениях, доменах перехода, устройстве, языках браузера и сайта, действиях с Files и словарём, переходах к статьям и баллах викторин. IP-адрес помогает примерно определить местоположение и различать посещения. Данные могут обрабатываться в США. Бесплатный тариф хранит статистику шесть месяцев.',
      control:'Поисковые запросы и отдельные ответы не передаются. Выбор сохраняется на устройстве на 180 дней. Его можно изменить или отозвать внизу страницы в разделе «Конфиденциальность и статистика». По вопросам о ваших правах обращайтесь в Tankothek. Также можно подать жалобу в орган по защите данных.'
    },
    'zh-CN': {
      settings:'隐私与统计', title:'可选统计', details:'隐私说明',
      no:'拒绝', yes:'允许', revoke:'撤回同意', keep:'保持开启',
      intro:'是否允许 Tankothek 通过 Umami 了解哪些 Files、语言和测验更受欢迎？拒绝后仍可使用全部功能。',
      data:'经你同意，Umami Software, Inc.（美国）会处理访问记录、来源域名、设备、浏览器和网站语言、Files 和术语表的使用情况、文章点击及测验得分。IP 地址用于估算位置和区分访问。数据可能在美国处理。免费方案保留六个月的统计数据。',
      control:'我们不会发送搜索内容或逐题答案。选择在此设备上保存 180 天。你可随时在页脚的“隐私与统计”中更改选择或撤回同意。如需行使数据权利，请联系 Tankothek。你也可以向数据保护机构投诉。'
    },
    ja: {
      settings:'プライバシーと統計', title:'任意のアクセス解析', details:'プライバシーの詳細',
      no:'拒否する', yes:'許可する', revoke:'同意を撤回', keep:'継続する',
      intro:'人気のある File、言語、クイズを把握するため、Tankothek が Umami を使ってもよいですか？ 拒否してもすべての機能を使えます。',
      data:'同意すると、Umami Software, Inc.（米国）が訪問、参照元ドメイン、端末、ブラウザーとサイトの言語、File と用語集の利用、記事のクリック、クイズの得点を処理します。IP アドレスはおおよその位置の推定と訪問の識別に使われます。データが米国で処理される場合があります。無料プランの統計保存期間は 6 か月です。',
      control:'検索語や個別の回答は送信しません。選択はこの端末に 180 日間保存され、ページ下部の「プライバシーと統計」からいつでも変更・撤回できます。権利の行使については Tankothek までご連絡ください。データ保護当局に申し立てることもできます。'
    },
    ko: {
      settings:'개인정보 및 통계', title:'선택적 통계 수집', details:'개인정보 처리 안내',
      no:'거절', yes:'허용', revoke:'동의 철회', keep:'계속 허용',
      intro:'어떤 File, 언어, 퀴즈가 인기 있는지 Tankothek이 Umami로 분석해도 될까요? 거절해도 모든 기능을 사용할 수 있습니다.',
      data:'동의하면 Umami Software, Inc.(미국)가 방문, 유입 도메인, 기기, 브라우저 및 사이트 언어, File과 용어집 이용, 기사 클릭 및 퀴즈 점수를 처리합니다. IP 주소는 대략적인 위치를 파악하고 방문을 구분하는 데 사용됩니다. 데이터는 미국에서 처리될 수 있습니다. 무료 요금제는 통계를 6개월간 보관합니다.',
      control:'검색어나 개별 답변은 전송하지 않습니다. 선택은 이 기기에 180일간 저장됩니다. 페이지 하단의 ‘개인정보 및 통계’에서 언제든지 변경하거나 철회할 수 있습니다. 권리 행사에 관해서는 Tankothek에 연락하세요. 개인정보 보호 기관에 민원을 제기할 수도 있습니다.'
    }
  };

  const host = 'tankothek.github.io';
  const base = '/the-escape-files/';
  const key = 'tankothek-escape-statistics-v1';
  const lifetime = 180 * 86400000;
  const panel = $('#privacyChoice');
  const settings = $('#privacySettings');
  const details = $('#privacyDetails');
  const reader = $('#reader');
  const glossary = $('#glossaryExamples');
  let choice, expiryTimer;
  let tracker, blocked = false;
  const queue = [];
  let page = '', language = '', openTerm = '', triedExample = false;

  function readChoice() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      if (typeof value?.allow === 'boolean' && Number.isFinite(value.until) &&
          value.until > Date.now() && value.until <= Date.now() + lifetime) return value;
    } catch { /* The visitor can still choose for the current page. */ }
    return null;
  }

  function enabled() {
    return choice?.allow && choice.until > Date.now() &&
      location.hostname === host && location.pathname.startsWith(base);
  }

  // Never send raw URLs, query strings, hashes, search text, individual answers or stored lists.
  function referringSite() {
    try {
      const ref = new URL(document.referrer);
      if (['https:', 'http:'].includes(ref.protocol) && ref.hostname !== host) return ref.origin;
    } catch {}
    return '';
  }

  // Umami's automatic navigation handler would count each language and hash change.
  // Emit only the virtual views and explicit events below. Recheck consent on dispatch.
  window.tankothekBeforeSend = (type, payload) => type === 'event' && enabled() ? payload : false;

  function loadTracker() {
    tracker = document.createElement('script');
    tracker.defer = true;
    tracker.referrerPolicy = 'no-referrer';
    tracker.src = 'https://cloud.umami.is/script.js';
    Object.assign(tracker.dataset, {
      websiteId:'9de6c2e1-aae1-4776-aa3e-017879ab407b',
      domains:host, autoTrack:'false', autoPageview:'false',
      excludeSearch:'true', excludeHash:'true', beforeSend:'tankothekBeforeSend'
    });
    tracker.onload = () => {
      for (const payload of queue.splice(0)) dispatch(payload);
    };
    tracker.onerror = () => { blocked = true; queue.length = 0; };
    document.head.append(tracker);
  }

  function dispatch(payload) {
    if (!enabled() || !window.umami?.track) return;
    try {
      const request = window.umami.track(({website, screen, language, hostname}) =>
        ({website, screen, language, hostname, ...payload}));
      request?.catch?.(() => {});
    } catch { /* Statistics never interrupt reading or a quiz. */ }
  }

  function send(payload) {
    if (!enabled() || blocked) return;
    if (!tracker) loadTracker();
    if (window.umami?.track) dispatch(payload);
    else if (queue.length < 50) queue.push(payload);
  }

  function event(name, properties = {}) {
    if (!enabled() || !page) return;
    send({url:page, title:document.title, name, data:{site_language:archiveLanguage, ...properties}});
  }

  // The home page only offers settings in the footer. Under Files, show a
  // collapsed invitation until the reader makes a choice. Never cover content.
  function resetNotice() {
    panel.open = false;
    details.open = false;
    panel.hidden = !!choice || (!reader.open && $('#library').hidden);
    if (reader.open && !choice) {
      if (panel.parentElement !== $('#readerScroll')) $('#readerScroll').append(panel);
    } else if (panel.parentElement !== document.body) $('footer').before(panel);
  }

  function view() {
    resetNotice();
    if (!enabled()) return;
    const file = reader.open && fileAtHash();
    const path = file ? base + 'file/' + file.id + '/' : base + ($('#library').hidden ? '' : '#library');
    if (path === page) return;
    const source = !page ? 'entry' : page === base ? 'home' : page === base + '#library' ? 'archive' : 'reader';
    const referrer = page || referringSite();
    page = path;
    send({url:page, referrer, title:file ? 'File ' + file.id + ' · ' + file.title : document.title});
    if (file) event('file_open', {file:file.id, week:file.week, source});
  }

  function localize() {
    const copy = labels[archiveLanguage] || labels.en;
    settings.textContent = copy.settings;
    $('#privacyTitle').textContent = copy.title;
    $('#privacyIntro').textContent = copy.intro;
    $('#privacyDetails summary').textContent = copy.details;
    $('#privacyData').textContent = copy.data;
    $('#privacyControl').textContent = copy.control;
    $('#privacyNo').textContent = choice?.allow ? copy.revoke : copy.no;
    $('#privacyYes').textContent = choice?.allow ? copy.keep : copy.yes;
    if (enabled() && language !== archiveLanguage) {
      event('site_language', {source:language ? 'switch' : 'initial'});
      language = archiveLanguage;
    }
  }

  function termOpened(panel) {
    if (!enabled() || !panel?.open || panel.dataset.term === openTerm) return;
    const term = glossaryTerms.find(([,id]) => id === panel.dataset.term);
    if (!term) return;
    openTerm = term[1];
    triedExample = false;
    event('term_open', {term:term[0], key:openTerm});
  }

  // Native toggle also covers links from the reader, daily term and search.
  glossary.addEventListener('toggle', e => {
    const item = e.target;
    if (!item.matches('details[data-term]')) return;
    if (item.open) termOpened(item);
    else if (item.dataset.term === openTerm) openTerm = '';
  }, true);
  function tryExample(e) {
    const item = e.target.closest('details[data-term][open]');
    if (!item || !enabled()) return;
    termOpened(item);
    if (!openTerm || triedExample) return;
    triedExample = true;
    event('term_example', {term:glossaryTerms[termIndex.get(openTerm) - 1][0], key:openTerm});
  }
  glossary.addEventListener('click', e => {
    if (e.target.closest('[data-example-phase]')) tryExample(e);
  });
  glossary.addEventListener('input', e => {
    if (e.target.closest('.term-tryout')) tryExample(e);
  });
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (!enabled() || link?.hostname !== 'paragraph.com') return;
    const week = Object.keys(WEEKS).find(n => weeklyArticle(WEEKS[n]).url === link.href);
    if (week) event('article_click', {week:Number(week), article_language:weeklyArticle(WEEKS[week]).lang});
  }, true);

  function scheduleExpiry() {
    clearTimeout(expiryTimer);
    if (!choice) return;
    const remaining = choice.until - Date.now();
    if (remaining <= 0) applyChoice(null);
    else expiryTimer = setTimeout(scheduleExpiry, Math.min(remaining, 2147483647));
  }

  function applyChoice(next) {
    const wasAllowed = !!choice?.allow;
    choice = next;
    scheduleExpiry();
    settings.hidden = false;
    if (!enabled()) {
      queue.length = 0;
      page = language = openTerm = '';
    }
    view();
    localize();
    if (!wasAllowed && enabled() && location.hash.startsWith('#term-')) {
      termOpened(glossary.querySelector('details[open]'));
    }
  }

  function choose(allow) {
    const next = {allow, until:Date.now() + lifetime};
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
    applyChoice(next);
    (reader.open ? $('#close') : settings).focus({preventScroll:true});
  }
  settings.addEventListener('click', () => {
    panel.hidden = false;
    panel.open = true;
    panel.querySelector('summary').focus({preventScroll:true});
    panel.scrollIntoView({block:'center', behavior:'instant'});
  });
  panel.addEventListener('toggle', () => {
    if (panel.open) return;
    details.open = false;
    if (choice || (!reader.open && $('#library').hidden)) {
      panel.hidden = true;
      if (panel.contains(document.activeElement)) settings.focus({preventScroll:true});
    }
  });
  $('#privacyNo').addEventListener('click', () => choose(false));
  $('#privacyYes').addEventListener('click', () => choose(true));
  reader.addEventListener('close', resetNotice);
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) applyChoice(readChoice());
  });
  window.addEventListener('pageshow', e => {
    if (e.persisted) applyChoice(readChoice());
  });
  window.tankothekStats = {event, view, language:localize};
  applyChoice(readChoice());
})();
