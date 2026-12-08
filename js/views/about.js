import { h, icon, ICONS } from '../util.js';
import { course } from '../data.js';
import { badge } from '../util.js';
import { renderBlocks } from './lesson.js';

export function render() {
  const c = course;
  const el = h('div', { class: 'view about' }, h('h1', {}, 'Course guide'));
  el.append(h('section', { class: 'card' }, h('h2', {}, 'Start here'), c.intro.start.split('\n\n').map((p) => h('p', { class: 'prose' }, p)),
    h('div', { class: 'labels' }, c.intro.labels.map((l) => h('p', {}, badge(l.label), ' ', l.meaning)))));
  el.append(h('section', { class: 'card' }, h('h2', {}, 'Study plan'),
    h('h3', {}, c.routine.title), h('ol', { class: 'steps' }, c.routine.steps.map((s) => h('li', {}, h('b', {}, s.title), h('span', {}, s.detail)))),
    h('h3', {}, 'Weekly rhythm'), h('div', { class: 'table-wrap' }, h('table', {}, h('tbody', {}, c.routine.weekly.map((w) => h('tr', {}, h('th', {}, w.day), h('td', {}, w.focus)))))),
    h('h3', {}, 'Review rule'), h('p', { class: 'prose' }, c.routine.reviewRule), h('p', { class: 'muted small' }, c.routine.paceNote)));
  el.append(h('section', { class: 'card' }, h('h2', {}, 'The source video'), c.intro.sourceVideo.map((p) => h('p', { class: 'prose' }, p)),
    c.intro.videos.map((v) => h('a', { class: 'link-row', href: v.href, target: '_blank', rel: 'noopener noreferrer' }, v.title + ' ↗'))));
  el.append(h('section', { class: 'card' }, h('h2', {}, 'Corrections to the source video'), h('ul', { class: 'prose-list' }, c.intro.corrections.map((x) => h('li', {}, x)))));
  el.append(h('details', { class: 'card' }, h('summary', {}, h('b', {}, 'Video chapters and course units')),
    h('div', { class: 'table-wrap' }, h('table', {}, h('thead', {}, h('tr', {}, ['Time', 'Chapter', 'Unit'].map((x) => h('th', {}, x)))), h('tbody', {}, c.intro.videoChapters.map((v) => h('tr', {}, h('td', {}, v.time), h('td', {}, v.chapter), h('td', {}, v.unit))))))));
  return el;
}
