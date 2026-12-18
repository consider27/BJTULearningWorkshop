'use strict';

// Lessons and chapter practice share the existing question IDs and saved records.
const workshopSubjects = {
  geometry: {
    name: '几何与代数', view: overlay, nav: 'courseNav', mobile: 'courseMobileLesson',
    content: 'courseContent', title: 'courseTitle', review: null,
    previous: 'prevLesson', next: 'nextLesson',
    chapters: courseData.map(chapter => ({
      id: chapter.id, title: chapter.title,
      lessons: chapter.lessons.map(item => ({id: item[0].split(' ')[0], title: item[0]})),
    })),
  },
  calculus: {
    name: '微积分', view: calculusOverlay, nav: 'calculusNav', mobile: 'calculusMobileNav',
    content: 'calculusContent', title: 'calculusTitle', review: null,
    previous: 'calculusPrevious', next: 'calculusNext',
    chapters: calculusTitles.map((title, index) => ({
      id: String(index + 1), title,
      lessons: calculusData.pages.filter(page => page.ch === index + 1),
    })),
  },
  c: {
    name: 'C 语言程序设计', view: cOverlay, nav: 'cNav', mobile: 'cMobileNav',
    content: 'cContent', review: 'cReviewMode', previous: 'cPrevious', next: 'cNext',
    chapters: cCourseData,
  },
};
let workshopPage = null;
let restoringWorkshopPage = false;

function workshopPageHash(subject, kind, key) {
  return `#/${subject}/${kind}/${encodeURIComponent(key)}`;
}

function recordWorkshopPage(subject, kind, key, title) {
  workshopPage = {subject, kind, key};
  const hash = workshopPageHash(subject, kind, key);
  document.title = `${title} · ${workshopSubjects[subject].name} · 学习工坊`;
  if (!restoringWorkshopPage && location.hash !== hash) window.history.pushState(null, '', hash);
}

function workshopChapter(subject, key, kind = 'lesson') {
  return workshopSubjects[subject].chapters.find(chapter => kind !== 'lesson'
    ? chapter.id === key
    : chapter.lessons.some(item => item.id === key));
}

function openWorkshopPage(subject, kind, key) {
  if (subject === 'c' && kind === 'knowledge') return false;
  const config = workshopSubjects[subject];
  const chapter = config && workshopChapter(subject, key, kind);
  if (!chapter) return false;
  hideWorkshopViews();
  leavePlatformHome();
  workshopPage = {subject, kind, key};
  if (subject === 'geometry') {
    const selected = kind === 'lesson' ? chapter.lessons.find(item => item.id === key)
      : chapter.lessons.find(item => item.title === courseState.lesson) || chapter.lessons[0];
    courseState.chapter = chapter.id;
    courseState.lesson = selected.title;
    saveCourse();
  } else if (subject === 'calculus') {
    if (kind === 'lesson') calculusState.topic = key;
    else if (!chapter.lessons.some(item => item.id === calculusState.topic)) calculusState.topic = chapter.lessons[0].id;
    saveCalculus();
  } else {
    if (kind === 'lesson') cCourseState.lesson = key;
    else if (!chapter.lessons.some(item => item.id === cCourseState.lesson)) cCourseState.lesson = chapter.lessons[0].id;
    saveCCourse();
  }
  config.view.classList.add('open');
  ({geometry: renderCourse, calculus: renderCalculus, c: renderC})[subject]();
  config.view.querySelector('.course-main').scrollTop = 0;
  return true;
}

function openChapterPractice(subject, chapter) {
  return openWorkshopPage(subject, 'practice', String(chapter));
}

function chapterEntries(subject, group) {
  const sections = subject === 'calculus' && calculusSections[group.id];
  const lessons = sections ? sections.map(([title, ...topics]) => ({title, topics, id: topics[0]})) : group.lessons;
  return [...lessons.map(item => ({...item, kind: 'lesson'})),
    ...(subject === 'c' ? [] : [{id: group.id, title: '知识清单 · 题型总结', kind: 'knowledge'}]),
    {id: group.id, title: '习题课', kind: 'practice'}];
}

function renderChapterNavigation(subject) {
  const config = workshopSubjects[subject];
  const current = workshopPage;
  const chapter = workshopChapter(subject, current.key, current.kind);
  const entries = config.chapters.flatMap(group => chapterEntries(subject, group));
  const active = item => current.kind === item.kind && (current.key === item.id || item.topics?.includes(current.key));
  const label = item => `${subject === 'c' && cCourseState.done.includes(item.id) ? '✓ ' : ''}${calculusEscape(item.title)}`;
  const nav = document.getElementById(config.nav);
  nav.innerHTML = config.chapters.map((group, index) => `<div class="course-chapter">
    <button class="${group === chapter ? 'active' : ''}" data-page="lesson/${group.lessons[0].id}">${index + 1} · ${calculusEscape(group.title)}</button>
    <div class="course-lessons">${chapterEntries(subject, group).map(item => `<button data-page="${item.kind}/${item.id}" ${item.kind === 'practice' ? `data-chapter-practice="${group.id}"` : ''}
      class="${active(item) ? 'active' : ''}" ${active(item) ? 'aria-current="page"' : ''}>${label(item)}</button>`).join('')}</div>
  </div>`).join('');
  const go = value => {
    const [kind, key] = value.split('/');
    openWorkshopPage(subject, kind, key);
  };
  nav.onclick = event => {
    const button = event.target.closest('[data-page]');
    if (button) go(button.dataset.page);
  };
  const mobile = document.getElementById(config.mobile);
  mobile.innerHTML = config.chapters.map((group, index) => `<optgroup label="${index + 1} · ${calculusEscape(group.title)}">${chapterEntries(subject, group).map(item => `<option value="${item.kind}/${item.id}" ${active(item) ? 'selected' : ''}>${label(item)}</option>`).join('')}</optgroup>`).join('');
  mobile.onchange = event => go(event.target.value);
  nav.querySelector('[aria-current="page"]')?.scrollIntoView({block: 'nearest'});
  const position = entries.findIndex(active);
  const previous = entries[position - 1];
  const next = entries[position + 1];
  const previousButton = current.kind !== 'lesson' ? config.view.querySelector('[data-chapter-previous]') : document.getElementById(config.previous);
  const nextButton = current.kind !== 'lesson' ? config.view.querySelector('[data-chapter-next]') : document.getElementById(config.next);
  previousButton.disabled = !previous;
  previousButton.textContent = previous?.kind === 'knowledge' ? '← 知识清单与题型总结' : previous?.kind === 'practice' ? '← 上一章习题课' : '← 上一节';
  previousButton.onclick = () => previous && go(`${previous.kind}/${previous.topics?.at(-1) || previous.id}`);
  nextButton.disabled = !next;
  nextButton.textContent = next?.kind === 'knowledge' ? '知识清单与题型总结 →' : next?.kind === 'practice' ? '进入本章习题课 →' : current.kind === 'practice' ? '下一章 →' : '下一节 →';
  nextButton.onclick = () => next && go(`${next.kind}/${next.id}`);
  const section = entries[position];
  if (!section.topics) return;

  const topicIndex = section.topics.indexOf(current.key);
  const partNav = document.createElement('nav');
  partNav.className = 'calculus-parts';
  partNav.setAttribute('aria-label', section.title);
  const heading = document.createElement('strong');
  heading.textContent = section.title;
  partNav.append(heading);
  if (section.topics.length > 1) {
    for (const id of section.topics) {
      const topic = chapter.lessons.find(page => page.id === id);
      const button = document.createElement('button');
      button.textContent = (calculusState.done.includes(id) ? '✓ ' : '') + topic.title.replace(/^\d+\.\d+ /, '').split('：')[0];
      if (id === current.key) button.setAttribute('aria-current', 'page');
      button.onclick = () => go(`lesson/${id}`);
      partNav.append(button);
    }
  }
  const hero = config.view.querySelector('.lesson-hero');
  hero.after(partNav);
  const previousTopic = section.topics[topicIndex - 1] || previous?.topics?.at(-1);
  if (previousTopic) {
    previousButton.onclick = () => go(`lesson/${previousTopic}`);
    if (topicIndex > 0) previousButton.textContent = '← 上一部分';
  }
  const nextTopic = section.topics[topicIndex + 1];
  if (nextTopic) {
    nextButton.textContent = '下一部分 →';
    nextButton.onclick = () => go(`lesson/${nextTopic}`);
  }
}

function renderChapterPractice(subject) {
  const config = workshopSubjects[subject];
  const chapter = workshopChapter(subject, workshopPage.key, 'practice');
  config.view.classList.remove('review-mode');
  if (config.review) document.getElementById(config.review).hidden = true;
  let questions;
  if (subject === 'geometry') {
    questions = chapterPaperMarkup(subject, chapter);
  } else if (subject === 'calculus') {
    questions = chapterPaperMarkup(subject, chapter);
  } else {
    questions = chapter.lessons.map(item => `<section data-practice-lesson="${item.id}"><h3>${cEsc(item.title)}</h3>${cQuizMarkup(item)}</section>`).join('');
  }
  document.getElementById(config.content).innerHTML = `<article class="${subject === 'c' ? 'c-lesson-card' : 'lesson-card'} chapter-practice">
    <header class="chapter-practice-heading">
      <p>第 ${config.chapters.indexOf(chapter) + 1} 章 · ${calculusEscape(chapter.title)}</p>
      <h2>习题课</h2>
    </header>
    ${questions}
    <div class="course-actions"><button data-chapter-previous>← 上一节</button><button data-chapter-next class="primary">下一章 →</button></div>
  </article>`;
  if (config.title) document.getElementById(config.title).textContent = config.name;
  if (subject === 'geometry') {
    document.getElementById('courseSubtitle').hidden = false;
    document.getElementById('courseSubtitle').textContent = `第 ${chapter.id} 章 · 习题课`;
    document.getElementById('courseProgressBar').parentElement.hidden = true;
    bindChapterPaper(subject, chapter, config.view);
  } else if (subject === 'calculus') {
    document.getElementById('calculusProgress').hidden = false;
    document.getElementById('calculusProgress').textContent = `第 ${chapter.id} 章 · 习题课`;
    bindChapterPaper(subject, chapter, config.view);
  } else {
    document.getElementById('cProgressText').textContent = `${chapter.title} · ${chapter.lessons.reduce((total, item) => total + item.quiz.length, 0)} 道练习`;
    chapter.lessons.forEach(item => bindCQuiz(config.view.querySelector(`[data-practice-lesson="${item.id}"]`), item));
    config.view.querySelectorAll('.c-quiz-question, .c-quiz-options span').forEach(element => highlightExamCode(element));
  }
  if (subject !== 'c') readingRail(config.view);
  recordWorkshopPage(subject, 'practice', chapter.id, `${chapter.title} · 习题课`);
  renderChapterNavigation(subject);
  rememberVisit({type: 'chapter-practice', key: `${subject}/${chapter.id}`, category: config.name, title: `${chapter.title} · 习题课`});
}

function renderChapterKnowledge(subject) {
  const config = workshopSubjects[subject];
  const chapter = workshopChapter(subject, workshopPage.key, 'knowledge');
  config.view.classList.remove('review-mode');
  document.getElementById(config.content).innerHTML = chapterKnowledgeMarkup(subject, chapter);
  if (config.title) document.getElementById(config.title).textContent = config.name;
  if (subject === 'geometry') {
    document.getElementById('courseSubtitle').hidden = false;
    document.getElementById('courseSubtitle').textContent = `第 ${chapter.id} 章 · 知识清单`;
    document.getElementById('courseProgressBar').parentElement.hidden = true;
  } else {
    document.getElementById('calculusProgress').hidden = false;
    document.getElementById('calculusProgress').textContent = `第 ${chapter.id} 章 · 知识清单`;
  }
  config.view.querySelectorAll('[data-summary-target]').forEach(button => {
    button.onclick = () => config.view.querySelector('#'+button.dataset.summaryTarget).scrollIntoView({block:'start'});
  });
  readingRail(config.view);
  config.view.querySelector('.lesson-toc h3').textContent = '本章清单导航';
  recordWorkshopPage(subject, 'knowledge', chapter.id, `${chapter.title} · 知识清单`);
  renderChapterNavigation(subject);
  rememberVisit({type:'chapter-knowledge',key:`${subject}/${chapter.id}`,category:config.name,title:`${chapter.title} · 知识清单`});
}

function finishLessonPage(subject, key) {
  const config = workshopSubjects[subject];
  const chapter = workshopChapter(subject, key);
  const lesson = chapter.lessons.find(item => item.id === key);
  if (config.review) document.getElementById(config.review).hidden = false;
  recordWorkshopPage(subject, 'lesson', key, lesson.title);
  renderChapterNavigation(subject);
}

const renderGeometryLesson = renderCourse;
renderCourse = function() {
  if (workshopPage?.subject === 'geometry' && workshopPage.kind === 'practice') return renderChapterPractice('geometry');
  if (workshopPage?.subject === 'geometry' && workshopPage.kind === 'knowledge') return renderChapterKnowledge('geometry');
  renderGeometryLesson();
  finishLessonPage('geometry', lesson().l[0].split(' ')[0]);
};
const renderCalculusTopic = renderCalculus;
renderCalculus = function() {
  if (workshopPage?.subject === 'calculus' && workshopPage.kind === 'practice') return renderChapterPractice('calculus');
  if (workshopPage?.subject === 'calculus' && workshopPage.kind === 'knowledge') return renderChapterKnowledge('calculus');
  renderCalculusTopic();
  finishLessonPage('calculus', calculusState.topic);
};
const renderCLesson = renderC;
renderC = function() {
  if (workshopPage?.subject === 'c' && workshopPage.kind === 'practice') return renderChapterPractice('c');
  renderCLesson();
  finishLessonPage('c', cCourseState.lesson);
};

const continueSubjectLesson = continueHubSubject;
continueHubSubject = function(kind) {
  workshopPage = null;
  continueSubjectLesson(kind);
};
const openHubLesson = openHubTarget;
openHubTarget = function(target) {
  workshopPage = null;
  openHubLesson(target);
};
const resumeWorkshopVisit = resumeVisit;
resumeVisit = function(item) {
  if (item.type === 'chapter-practice' || item.type === 'chapter-knowledge') {
    const [subject, chapter] = item.key.split('/');
    openWorkshopPage(subject, item.type === 'chapter-knowledge' ? 'knowledge' : 'practice', chapter);
    return;
  }
  workshopPage = null;
  resumeWorkshopVisit(item);
};
for (const id of ['courseClose', 'calculusClose', 'cClose']) {
  document.getElementById(id).onclick = () => { hideWorkshopViews(); showPlatformHome(); };
}

// Append new papers to keep published links stable across catalog updates.
const examPageIds = [
  "algebra-2023-final",
  "algebra-2022-final",
  "algebra-2020-final",
  "algebra-2019-final",
  "algebra-2018-final",
  "algebra-2017-final",
  "algebra-2016-final",
  "algebra-2024-monthly2",
  "algebra-2023-monthly2",
  "algebra-2022-monthly2",
  "algebra-2021-monthly2",
  "algebra-2020-monthly2",
  "algebra-2019-monthly2",
  "algebra-2018-monthly2",
  "algebra-2017-monthly2",
  "cpp-2016-5",
  "cpp-2014-2",
  "cpp-2013-1",
  "cpp-2006-0",
  "cpp-0-56",
  "xigai-2025-33",
  "xigai-2024-30",
  "xigai-2024-32",
  "xigai-2023-28",
  "signal-2023-21",
  "physics1-2023-final",
  "physics1-2022-final",
  "physics1-2021-final",
  "physics1-2020-final",
  "physics1-2019-final",
  "physics1-2018-final",
  "physics1-2024-midterm",
  "physics1-2023-midterm",
  "physics1-2022-midterm",
  "physics1-2020-midterm",
  "physics1-2018-midterm",
  "physics1-2017-midterm",
  "phy2-2024-54",
  "phy2-2022-16",
  "phy2-2021-14",
  "phy2-2020-9",
  "phy2-2016-7",
  "calculus1-2023-final",
  "calculus1-2022-final",
  "calculus1-2021-final",
  "calculus1-2020-final",
  "calculus1-2019-final",
  "calculus1-2018-final",
  "calculus1-2017-final",
  "calculus1-2016-final",
  "calculus1-2023-monthly1",
  "calculus1-2022-monthly1",
  "calculus1-2021-monthly1",
  "calculus1-2020-monthly1",
  "calculus1-2019-monthly1",
  "calculus1-2018-monthly1",
  "calculus1-2017-monthly1",
  "calculus1-2016-monthly1",
  "calculus1-2015-monthly1",
  "calculus1-2014-monthly1",
  "calculus1-2013-monthly1",
  "calculus1-2024-monthly2",
  "calculus1-2023-monthly2",
  "calculus1-2022-monthly2",
  "calculus1-2021-monthly2",
  "calculus1-2020-monthly2",
  "calculus1-2019-monthly2",
  "calculus1-2018-monthly2",
  "calculus1-2017-monthly2",
  "calculus2-2023-final",
  "calculus2-2020-final",
  "calculus2-2019-final",
  "calculus2-2018-final",
  "calculus2-2017-final",
  "calculus2-2016-final",
  "calculus2-2015-final",
  "calculus2-2014-final",
  "calculus2-2021-midterm",
  "calculus2-2024-monthly1",
  "calculus2-2022-monthly1",
  "calculus2-2020-monthly1",
  "calculus2-2018-monthly1",
  "calculus2-2017-monthly1",
  "calculus2-2016-monthly1",
  "calculus2-2023-monthly2",
  "calculus2-2022-monthly2",
  "calculus2-2020-monthly2",
  "calculus2-2018-monthly2",
  "calculus2-2017-monthly2",
  "calculus2-2016-monthly2",
  "probability-2024-final",
  "probability-2023-final",
  "probability-2021-final",
  "probability-2020-final",
  "probability-2019-final",
  "asm-2023-18",
  "arch-2024-24",
  "arch-2024-25",
  "arch-2023-19",
  "arch-2022-15",
  "arch-2021-12",
  "comm-2024-11",
  "comm-2023-10"
];

const paperNumbers = new Map(examPageIds.map((id, i) => [id, String(i + 1).padStart(3, '0')]));
let examPath = '#/exams';

function setExamPath(path, title, replace = false) {
  examPath = path;
  if (examOverlay.hidden) return;
  document.title = `${title} · 学习工坊`;
  if (location.hash !== path && !restoringWorkshopPage) {
    window.history[replace ? 'replaceState' : 'pushState'](null, '', path);
  }
}

const showExamDirectory = renderExamLibrary;
renderExamLibrary = function() {
  showExamDirectory();
  setExamPath('#/exams', '真题刷题');
};

const showNumberedReference = openExamReference;
openExamReference = function(paper) {
  showNumberedReference(paper);
  const number = paperNumbers.get(paper.id);
  $('examView').querySelector('h1').prepend(`${number} · `);
  setExamPath(`#/exams/${number}/reference`, `${number} · ${paper.subject} · 参考资料`);
};

const showNumberedQuestion = renderExamPaper;
renderExamPaper = function() {
  showNumberedQuestion();
  const exam = activeExam;
  if (exam.retry || exam.key !== `${exam.p.id}:${exam.mode}`) {
    setExamPath('#/exams', '真题刷题');
    return;
  }
  const number = paperNumbers.get(exam.p.id);
  const ordinal = exam.qs.slice(0, exam.session.index + 1).filter(q => !sectionHeadingOnly(q)).length;
  const prefix = `#/exams/${number}/${exam.mode}/`;
  const label = `${number} · ${exam.p.subject} · 第 ${ordinal} 题`;
  $('examView').querySelector('.exam-heading h1').prepend(`${number} · `);
  setExamPath(prefix + ordinal, label, location.hash.startsWith(prefix));
};

function restoreExamPath(hash) {
  const match = /^#\/exams\/(\d{3})(?:\/(practice|mock|reference)(?:\/([1-9]\d*))?)?$/.exec(hash);
  if (!match) return false;
  const paper = examCatalog.find(p => p.id === examPageIds[Number(match[1]) - 1]);
  if (!paper) return false;
  selectedPaper = paper;
  openExamLibrary();
  if (paper.referenceOnly) {
    openExamReference(paper);
    return true;
  }
  const mode = match[2] === 'mock' ? 'mock' : 'practice';
  examPath = hash;
  withExamPapers([paper.id], () => {
    if (location.hash !== hash || examOverlay.hidden || examPath !== hash) return;
    const questions = examQuestions[paper.id];
    const target = questions.filter(q => !sectionHeadingOnly(q))[Number(match[3] || 1) - 1];
    const key = `${paper.id}:${mode}`;
    const session = examState.sessions[key] ||= {answers:{}, flags:{}, elapsed:0, submitted:false};
    session.index = target ? questions.indexOf(target) : 0;
    startExam(paper.id, mode);
  });
  return true;
}

function restoreWorkshopPage() {
  restoringWorkshopPage = true;
  let opened = false;
  let examOpened = false;
  try {
    const match = /^#\/(geometry|calculus|c)\/(lesson|knowledge|practice)\/([^/]+)$/.exec(location.hash);
    if (match) opened = openWorkshopPage(match[1], match[2], decodeURIComponent(match[3]));
    if (!opened) {
      workshopPage = null;
      if (location.hash === '#/calculator') {
        hideWorkshopViews();
        leavePlatformHome();
        window.dispatchEvent(new Event('resize'));
      } else if (location.hash === '#/exams') openExamLibrary();
      else if (restoreExamPath(location.hash)) examOpened = true;
      else { hideWorkshopViews(); showPlatformHome(); }
    }
  } catch (error) {
    if (!(error instanceof URIError)) throw error;
    hideWorkshopViews();
    showPlatformHome();
  } finally {
    restoringWorkshopPage = false;
  }
  const canonical = examOpened ? examPath : opened ? workshopPageHash(workshopPage.subject, workshopPage.kind, workshopPage.key)
    : ['#/calculator', '#/exams'].includes(location.hash) ? location.hash : '#/';
  if (canonical !== location.hash) window.history.replaceState(null, '', canonical);
}
window.addEventListener('hashchange', restoreWorkshopPage);

const workshopViewObserver = new MutationObserver(() => {
  if (Object.values(workshopSubjects).some(config => config.view.classList.contains('open'))) return;
  const hash = !platformHome.hidden ? '#/' : !examOverlay.hidden ? examPath : '#/calculator';
  workshopPage = null;
  if (!examOverlay.hidden && hash !== '#/exams') return;
  document.title = `${hash === '#/exams' ? '真题刷题 · ' : hash === '#/calculator' ? '计算工具 · ' : ''}学习工坊`;
  if (!restoringWorkshopPage && location.hash !== hash) window.history.pushState(null, '', hash);
});
for (const view of [platformHome, overlay, calculusOverlay, cOverlay, examOverlay]) {
  workshopViewObserver.observe(view, {attributes: true, attributeFilter: ['class', 'hidden']});
}

const chapterPageStyle = document.createElement('style');
chapterPageStyle.textContent = `
  .calculus-parts{display:flex;flex-wrap:wrap;gap:8px;margin-block:18px}
  .calculus-parts strong{width:100%;line-height:1.6}
  .calculus-parts button{font-size:13px;white-space:normal;line-height:1.5}
  .calculus-parts [aria-current]{background:var(--accent-soft);color:var(--green);border-color:var(--green)}
  .course-main .chapter-practice-heading{display:block;height:auto;padding:24px 0 20px;margin-bottom:24px;border-bottom:1px solid var(--line)}
  .course-main .chapter-practice-heading p{margin:0 0 8px;font-size:13px;line-height:1.6;color:var(--muted)}
  .course-main .chapter-practice-heading h2{margin:0;font:600 24px/1.4 var(--font);letter-spacing:normal;color:var(--text)}
  .chapter-practice>.practice-card{border-top:0;margin-top:0;padding-top:0}
  .chapter-practice-filter{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:20px}
  .chapter-practice-filter select{max-width:100%;min-width:0}
  .chapter-practice select{max-width:100%}
  .chapter-summary-links{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0 30px}
  .chapter-knowledge-topic{padding:24px 0;border-bottom:1px solid var(--line)}
  .chapter-knowledge-topic h3,.chapter-type h3{font-size:20px;color:var(--text);line-height:1.6}
  .chapter-knowledge-topic h4{font-size:15px;margin:20px 0 8px}
  .chapter-knowledge p,.chapter-knowledge li{line-height:2;font-size:15px}
  .chapter-knowledge>section{padding-top:16px;scroll-margin-top:22px}
  .chapter-type{margin:24px 0;padding:24px;background:var(--panel2);border:1px solid var(--line);border-radius:14px}
  .chapter-type h3{margin:8px 0 16px}
  .chapter-trap{border-left:3px solid var(--green);padding-left:14px;margin-top:18px}
  .chapter-written,.chapter-basic{padding:26px 0;margin-top:28px;scroll-margin-top:20px}
  .chapter-written>.practice-heading h3,.chapter-basic>.practice-heading h3{font-size:17px;color:var(--text);line-height:1.65}
  .chapter-written textarea{box-sizing:border-box;max-width:100%;min-width:0}
  .chapter-written details,.chapter-basic details{margin:20px 0}
  .chapter-written summary,.chapter-basic summary{cursor:pointer;line-height:1.8}
  .paper-section-title{padding-top:28px;margin-top:30px!important;border-top:2px solid var(--line)}
  .chapter-written [aria-pressed=true]{border-color:var(--green);color:var(--green)}
  .chapter-knowledge .formula{overflow-x:auto;max-width:100%;box-sizing:border-box}
  @media(max-width:760px){.chapter-type{padding:16px}.chapter-knowledge p,.chapter-knowledge li{font-size:14px}.chapter-written>.practice-heading,.chapter-basic>.practice-heading{align-items:flex-start;gap:8px;flex-wrap:wrap}}
  @media(max-width:760px){.course-main .chapter-practice-heading{padding:20px 0 16px;margin-bottom:20px}.course-main .chapter-practice-heading h2{font-size:21px}}
`;
document.head.append(chapterPageStyle);
restoreWorkshopPage();
