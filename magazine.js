const magCopy = () => magazineStrings[archiveLanguage];
const termIndex = new Map(glossaryTerms.map(([, id], index) => [id, index + 1]));
const termText = id => glossaryTranslations[archiveLanguage][termIndex.get(id)];
const termUrl = id => '#term-' + id;

function renderThemeControl() {
  const light = document.documentElement.dataset.theme === 'light';
  const button = $('#themeSwitch');
  button.title = light ? magCopy().dark : magCopy().light;
  button.setAttribute('aria-label', button.title);
  $('meta[name="theme-color"]').content = light ? '#fbfaf6' : '#040918';
}
$('#themeSwitch').addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('tankothek-theme', root.dataset.theme); } catch {}
  renderThemeControl();
});

function renderLead(file) {
  const copy = magCopy();
  const extra = leadEditions[file.id];
  const [accent, teaser] = extra?.copy?.[archiveLanguage] || [];
  const {title, topic} = fileText(file);
  const scene = $('#leadImage');
  const useCover = () => {
    scene.onerror = null;
    $('#leadStory').classList.add('original-art');
    scene.src = file.cover || fileThumbnail(file);
  };
  if (extra?.image) {
    $('#leadStory').classList.remove('original-art');
    scene.onerror = useCover;
    scene.src = extra.image;
  } else useCover();

  const date = new Intl.DateTimeFormat(archiveLanguage, {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
  $('#leadDate').innerHTML = `<span>${escapeHTML(strings().file)} ${file.id}</span><span aria-hidden="true">/</span><time datetime="${file.date}">${date.format(new Date(file.date))}</time>`;
  const heading = $('#front-title');
  heading.textContent = title;
  heading.classList.toggle('long-title', title.length > 29);
  if (accent) {
    const emphasis = document.createElement('em');
    emphasis.textContent = accent;
    heading.append(' ', emphasis);
  }
  $('#leadSummary').textContent = teaser || topic;
  $('#frontFileLabel').textContent = copy.open;
  $('#frontGuideLabel').textContent = copy.start;
  const link = $('#frontLatestFile');
  link.href = '#file-' + file.id;
  link.dataset.open = file.id;
}

function renderWeeklyStory() {
  const card = $('#frontLatestArticle');
  const latest = Object.entries(WEEKS).reverse().find(([, week]) => weeklyArticle(week).url);
  card.hidden = !latest;
  if (!latest) return;
  const [number, details] = latest;
  const article = weeklyArticle(details);
  const headline = recapHeadlines[number]?.[archiveLanguage];
  card.innerHTML = `<p class="kicker">${escapeHTML(magCopy().weekly)}</p>
    <a class="recap-link" href="${escapeHTML(article.url)}" rel="noreferrer" hreflang="${article.lang}">
      ${article.cover ? `<div class="recap-art${number === '10' ? ' audit-detail' : ''}"><img src="${escapeHTML(article.cover)}" alt="" decoding="async"></div>` : ''}
      <div><h2 lang="${headline ? archiveLanguage : article.lang}">${escapeHTML(headline || article.title)}</h2>
      <span class="text-link">${escapeHTML(strings().paragraph)}</span></div>
    </a>`;
}

function renderProgress() {
  const copy = magCopy();
  const total = publishedIds.size;
  const count = completed.size;
  const progress = $('#progressStrip');
  progress.innerHTML = `<div class="progress-label"><span>${escapeHTML(copy.progress)}</span>
    <strong>${count} / ${total}</strong></div>
    <progress aria-label="${escapeHTML(copy.progress)}" max="${total}" value="${count}"></progress>
    <a href="#library" data-home-filter data-filter="${count === total ? 'read' : 'unread'}">${escapeHTML(count === total ? copy.read : copy.unread)} · ${count === total ? total : total - count}</a>
    <a href="#library" data-home-filter data-filter="saved"><span aria-hidden="true">♡</span> ${escapeHTML(strings().saved)} · <span id="homeSavedCount">${saved.size}</span></a>
    <button type="button" data-start-quiz aria-haspopup="dialog">${escapeHTML(copy.quiz)}</button>`;
  renderFocus();
}
function renderFocus() {
  const copy = magCopy();
  $('#featuredTitle').textContent = copy.focus;
  $('#focusList').innerHTML = featureFiles.map(file => `<a href="#file-${file.id}" data-open="${file.id}">
    <img src="${fileThumbnail(file)}" alt="" loading="lazy" decoding="async">
    <span><small>${escapeHTML(strings().file)} ${file.id} · ${formatFileDate(file.date)}</small>
    <strong>${escapeHTML(fileText(file).title)}</strong></span>
    ${completed.has(file.id) ? `<span class="complete-note" aria-label="${escapeHTML(copy.read)}">✓</span>` : ''}
  </a>`).join('');
}

// Count calendar days in Vienna, including days when the clocks change.
function dayInVienna(date = new Date()) {
  const day = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Vienna'}).format(date);
  return Math.round((Date.parse(day) - Date.UTC(2026,11,14)) / 86400000);
}
function dailyTermId(day) {
  const keys = [...termIndex.keys()];
  const index = keys.indexOf('usdc') + day;
  return keys[((index % keys.length) + keys.length) % keys.length];
}
function renderDailyTerm() {
  const copy = magCopy();
  const id = dailyTermId(dayInVienna());
  const [label, definition] = termText(id);
  const card = $('#dailyTerm');
  card.dataset.day = dayInVienna();
  card.innerHTML = `<p class="kicker">${escapeHTML(copy.term)}</p>
    <h2 id="dailyTermTitle">${escapeHTML(label)}</h2><p>${escapeHTML(definition)}</p>
    <a class="text-link" href="${termUrl(id)}" data-reader-term>${escapeHTML(copy.tryIt)}</a>`;
}
function refreshDay() {
  if (!document.hidden && Number($('#dailyTerm').dataset.day) !== dayInVienna()) renderDailyTerm();
}
document.addEventListener('visibilitychange', refreshDay);
setInterval(refreshDay, 60000);

function renderFrontNavigation() {
  renderThemeControl();
  const current = featureFiles[0];
  $('#leadStory').hidden = !current;
  if (!current) return;
  renderLead(current);
  renderWeeklyStory();
  renderProgress();
  renderDailyTerm();
  renderQuickQuiz(current);
  renderWeeklyChallenge(current.week);
}

// Weekly quizzes prefer editorial questions, then use the translated glossary.
function weeklyTerms(week) {
  const related = glossaryTerms.filter(([,id,relatedFile = id,number]) =>
    number === week || files.some(f => f.week === week && f.id === relatedFile));
  const picks = [...(quizTopics[week] || []), ...related.map(t => t[1])];
  for (const f of files.filter(f => f.week === week)) {
    const text = cleanSearch([f.title,f.topic,f.body,...f.tags].join(' '));
    for (const [name,id] of glossaryTerms) {
      if (name.length >= 3 && text.includes(cleanSearch(name))) picks.push(id);
    }
  }
  return [...new Set([...picks, ...termIndex.keys()])].filter(key => termIndex.has(key)).slice(0,5);
}

function glossaryQuestion(keys, index, week) {
  const key = keys[index];
  const [title, definition] = termText(key);
  const other = keys[(index + 1 + (week % 4)) % keys.length];
  const correct = (index * 3 + week + Math.floor(index / 2)) % 2;
  const options = [termText(other)[0]];
  options.splice(correct, 0, title);
  // Hide a term in the clue when a definition starts with its name.
  let clue = definition;
  const aliases = [...title.split(/\s*\/\s*/), glossaryTerms[termIndex.get(key)-1][0]].sort((a,b) => b.length-a.length);
  for (const name of aliases) {
    if (name.length >= 2) clue = clue.replaceAll(name, '…');
  }
  return {question:magCopy().match, clue, options, correct, why:definition, term:key};
}

function weeklySet(week) {
  const custom = weeklyQuestions[week];
  if (custom?.[archiveLanguage]?.length === 5) {
    return custom[archiveLanguage].map(([question,a,b,why],i) =>
      ({question,options:[a,b],correct:custom.correct[i],why}));
  }
  const keys = weeklyTerms(week);
  return keys.map((_,i) => glossaryQuestion(keys,i,week));
}

function choiceMarkup(q, selected) {
  return `${q.clue ? `<p class="quiz-clue">${escapeHTML(q.clue)}</p>` : ''}
    <div class="quiz-choices">${q.options.map((text,i) => {
      const done = selected !== undefined;
      const state = !done ? '' : i === q.correct ? 'right' : i === selected ? 'wrong' : '';
      const icon = state === 'right' ? '✓' : state === 'wrong' ? '×' : 'AB'[i];
      return `<button type="button" class="${state}" data-choice="${i}" ${done ? 'disabled' : ''}><b aria-hidden="true">${icon}</b><span>${escapeHTML(text)}</span></button>`;
    }).join('')}</div>`;
}
function feedback(q, selected) {
  const copy = magCopy();
  return `<p class="quiz-feedback" tabindex="-1" role="status"><strong>${escapeHTML(selected === q.correct ? copy.correct : copy.incorrect)}</strong> ${escapeHTML(q.why)}</p>`;
}

let quickSelection, quickCorrect;
function renderQuickQuiz(file) {
  const extra = leadEditions[file.id];
  const copy = magCopy();
  const row = extra?.copy?.[archiveLanguage];
  let q;
  if (row?.[2]) {
    const [,, question, wrong, right, why] = row;
    const correct = file.n % 2;
    q = {question, options:correct ? [wrong,right] : [right,wrong], correct, why, term:extra.term};
  } else {
    const keys = weeklyTerms(file.week);
    const chosen = extra?.term || readerGlossaryOverrides[file.id]?.[0] ||
      glossaryTerms.find(([,id,relatedFile = id]) => relatedFile === file.id)?.[1];
    if (chosen && termIndex.has(chosen)) keys.unshift(chosen);
    const keyset = [...new Set(keys)].slice(0,5);
    q = glossaryQuestion(keyset, chosen ? 0 : (file.n - 1) % 5, file.week);
  }
  quickCorrect = q.correct;
  const quick = $('#quickQuiz');
  const done = quickSelection !== undefined;
  quick.innerHTML = `<p class="kicker">${escapeHTML(copy.quick)}</p><h2 id="quickHeading">${escapeHTML(q.question)}</h2>
    ${choiceMarkup(q, quickSelection)}
    ${done ? feedback(q, quickSelection) + `<div class="quick-actions">
      <a class="text-link" href="${termUrl(q.term)}" data-reader-term>${escapeHTML(copy.explore)}</a>
      <button type="button" data-start-quiz>${escapeHTML(copy.quiz)}</button>
    </div>` : ''}`;
}
$('#quickQuiz').addEventListener('click', event => {
  const option = event.target.closest('[data-choice]');
  if (!option || quickSelection !== undefined) return;
  quickSelection = Number(option.dataset.choice);
  window.tankothekStats?.event('quick_quiz_complete', {
    file:featureFiles[0].id, score:Number(quickSelection === quickCorrect)
  });
  renderQuickQuiz(featureFiles[0]);
  $('#quickQuiz .quiz-feedback').focus({preventScroll:true});
});

const weekDialog = $('#weekQuiz');
const quizBody = $('#weekQuizBody');
let challenge;
function renderWeeklyChallenge(week) {
  const copy = magCopy();
  const title = `${strings().week} ${weekNumber(week)} · ${weekTitle(week)}`;
  $('#weeklyChallenge').innerHTML = `<div><p class="kicker">${escapeHTML(copy.quiz)} · ${escapeHTML(copy.five)}</p>
    <h3>${escapeHTML(title)}</h3></div><button type="button" data-start-quiz aria-haspopup="dialog">${escapeHTML(copy.startQuiz)}</button>`;
  $('#closeQuiz').setAttribute('aria-label', copy.closeQuiz);
}
function startQuiz(week) {
  challenge = {week, questions:weeklySet(week), index:0, selections:[]};
  if (!weekDialog.open) weekDialog.showModal();
  window.tankothekStats?.event('weekly_quiz_start', {week});
  showWeekQuestion();
}
function weeklyScore() {
  return challenge.questions.filter((q, i) => challenge.selections[i] === q.correct).length;
}
function showWeekQuestion() {
  const {week,questions,index,selections} = challenge;
  const q = questions[index];
  const selected = selections[index];
  const copy = magCopy();
  const score = weeklyScore();
  const next = index === questions.length - 1 ? copy.finish : copy.next;
  const options = Object.keys(WEEKS).map(Number).reverse().filter(n =>
    files.some(file => file.week === n && publishedIds.has(file.id)));
  const selector = `<select id="quizWeek" aria-label="${escapeHTML(strings().week)}">${options.map(n =>
    `<option value="${n}" ${n === week ? 'selected' : ''}>${escapeHTML(strings().week)} ${weekNumber(n)} · ${escapeHTML(weekTitle(n))}</option>`).join('')}</select>`;
  quizBody.innerHTML = `<p class="kicker">${escapeHTML(copy.quiz)} · ${q ? index+1 : questions.length} / ${questions.length}</p>
    ${selector}<progress aria-label="${escapeHTML(copy.quiz)}" max="${questions.length}" value="${selections.length}"></progress>
    ${q ? `<h2 id="weekQuizTitle" tabindex="-1">${escapeHTML(q.question)}</h2>${choiceMarkup(q, selected)}
      ${selected === undefined ? '' : feedback(q,selected) + `<button class="gold-link" type="button" data-next-question>${escapeHTML(next)}</button>`}` :
      `<h2 id="weekQuizTitle" tabindex="-1">${escapeHTML(copy.score)} <strong>${score} / ${questions.length}</strong></h2>
      <ol class="quiz-summary">${questions.map((item,i) =>
        `<li><span aria-hidden="true">${item.correct === selections[i] ? '✓' : '×'}</span><div>
          <strong>${escapeHTML(item.clue || item.question)}</strong>
          <p>${escapeHTML(copy.answer)} · ${escapeHTML(item.options[item.correct])}</p></div></li>`).join('')}</ol>
      <button class="gold-link" type="button" data-retry>${escapeHTML(copy.retry)}</button>`}`;
  if (selected === undefined) weekDialog.scrollTop = 0;
  (quizBody.querySelector('.quiz-feedback') || $('#weekQuizTitle')).focus({preventScroll:true});
  if (selected !== undefined) quizBody.querySelector('[data-next-question]').scrollIntoView({block:'nearest'});
}
document.addEventListener('click', event => {
  if (event.target.closest('[data-start-quiz]')) startQuiz(featureFiles[0].week);
});
$('#closeQuiz').addEventListener('click', () => weekDialog.close());
quizBody.addEventListener('change', event => {
  if (event.target.id === 'quizWeek') startQuiz(Number(event.target.value));
});
quizBody.addEventListener('click', event => {
  const option = event.target.closest('[data-choice]');
  if (option && challenge.selections.length === challenge.index) {
    challenge.selections.push(Number(option.dataset.choice));
    if (challenge.selections.length === challenge.questions.length) {
      window.tankothekStats?.event('weekly_quiz_complete', {
        week:challenge.week, score:weeklyScore(), total:challenge.questions.length
      });
    }
    showWeekQuestion();
  } else if (event.target.closest('[data-next-question]')) {
    challenge.index++;
    showWeekQuestion();
  } else if (event.target.closest('[data-retry]')) startQuiz(challenge.week);
});
