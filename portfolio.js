import { collections, examples, profiles, skills, sourceCollections, work as sourceWork } from './notion-portfolio.js';
import { english, local, locale } from './locale.js';
import { englishCollections, englishProfiles, englishSourceCollections, translateProject } from './portfolio-en.js';

const work = english ? sourceWork.map(translateProject) : sourceWork;

const $ = (id) => document.getElementById(id);
function create(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function external(label, url, className) {
  const link = create('a', label, className);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}
function addList(id, entries, makeItem) {
  $(id).replaceChildren(...entries.map((entry) => {
    const item = create('li');
    item.append(...makeItem(entry));
    return item;
  }));
}
function button(label, className) {
  const item = create('button', label, className);
  item.type = 'button';
  return item;
}
function selectButton(group, selected) {
  for (const target of group.querySelectorAll('button')) {
    target.setAttribute('aria-pressed', String(target === selected));
  }
}
function chooseFrom(group, property, action) {
  group.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target || !Object.hasOwn(target.dataset, property)) return;
    selectButton(group, target);
    action(target.dataset[property]);
  });
}

addList('profile-links', profiles, ([label, description, url]) => {
  const [title, detail] = english ? englishProfiles[label] : [label, description];
  return [external(title, url, 'text-link'), create('span', detail)];
});
addList('source-links', sourceCollections, ([label, url]) => [external(local(label, englishSourceCollections[label] ?? label), url, 'text-link')]);
addList('sample-grid', examples, ([title, filename, url]) => {
  const item = external(undefined, url);
  item.append(create('strong', title), create('span', filename));
  return [item];
});

function renderSkills(group) {
  addList('skills-grid', skills[group], ([label, url]) => [external(label, url)]);
}
chooseFrom($('skill-control'), 'skills', renderSkills);
renderSkills('core');

const collectionNames = new Map(english ? Object.entries(englishCollections) : collections);
const dialog = $('portfolio-dialog');
const fields = [
  local('Periode / tanggal', 'Period / date'),
  local('Organisasi / proyek', 'Organization / project'),
  local('Peran', 'Role'),
  local('Tim', 'Team'),
];
const toolLabel = local('Perangkat dan pendekatan', 'Tools and methods');
const caseNavigation = $('case-navigation');
const caseSections = ['summary', 'analysis', 'sources'];

function showCaseSection(section) {
  for (const name of caseSections) $('case-pane-' + name).hidden = name !== section;
}
chooseFrom(caseNavigation, 'casePane', showCaseSection);

function openProject(project) {
  $('portfolio-dialog-category').textContent = collectionNames.get(project.collection) + ' · ' + project.domain;
  $('portfolio-dialog-title').textContent = project.title;
  $('portfolio-question').textContent = project.question;
  $('portfolio-dialog-summary').textContent = project.summary;
  $('case-nav-analysis').hidden = !project.sections?.length;
  selectButton(caseNavigation, $('case-nav-summary'));
  showCaseSection('summary');
  const meta = (project.meta ?? []).map((value, index) => {
    const item = create('div');
    item.append(create('dt', fields[index]), create('dd', value));
    return item;
  });
  if (project.tools?.length) {
    const item = create('div');
    item.append(create('dt', toolLabel), create('dd', project.tools.join(' · ')));
    meta.push(item);
  }
  $('portfolio-meta').replaceChildren(...meta);
  const highlight = $('portfolio-highlight');
  highlight.hidden = !project.highlight;
  highlight.replaceChildren(...(project.highlight ? [
    create('strong', project.highlight[0]), create('span', project.highlight[1])
  ] : []));
  $('portfolio-case-content').replaceChildren(...(project.sections ?? []).map(([label, text]) => {
    const step = create('li');
    step.append(create('h3', label), create('p', text));
    return step;
  }));
  const files = $('portfolio-files');
  files.hidden = !project.files?.length;
  files.replaceChildren();
  if (project.files?.length) {
    const list = create('ul');
    list.append(...project.files.map((name) => create('li', name)));
    files.append(create('h3', local('Lampiran di Notion', 'Attachments on Notion')), list);
  }
  $('portfolio-external').replaceChildren(
    external(local('Buka halaman proyek di Notion', 'Open the project on Notion'), project.url, 'button primary'),
    ...(project.links ?? []).map(([label, url]) => external(label, url, 'text-link'))
  );
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const within = event.clientX >= bounds.left && event.clientX <= bounds.right &&
    event.clientY >= bounds.top && event.clientY <= bounds.bottom;
  if (!within) dialog.close();
});

const filters = $('collection-filter');
for (const [value, text] of [['', local('Semua', 'All')], ...collectionNames]) {
  const option = button(text);
  option.dataset.collection = value;
  option.setAttribute('aria-pressed', String(!value));
  filters.append(option);
}
const domain = $('domain-filter');
for (const name of [...new Set(work.map(({ domain }) => domain))].sort((a,b) => a.localeCompare(b, locale))) {
  domain.append(new Option(name, name));
}
const search = $('portfolio-search');
const more = $('more-projects');
const grid = $('portfolio-grid');
const pageSize = 9;
let collection = '';
let limit = pageSize;

function makeCard(project) {
  const article = create('article', undefined, 'portfolio-card');
  article.dataset.collection = project.collection;
  const banner = create('div', undefined, 'card-banner');
  banner.append(create('span', project.domain));
  if (project.highlight) {
    const metric = create('div', undefined, 'card-metric');
    metric.append(create('strong', project.highlight[0]), create('small', project.highlight[1]));
    banner.append(metric);
  }
  const body = create('div', undefined, 'portfolio-card-body');
  const open = button(local('Baca detail proyek', 'Read project details'), 'case-link');
  open.setAttribute('aria-label', local('Baca detail proyek ', 'Read project details for ') + project.title);
  open.setAttribute('aria-haspopup', 'dialog');
  open.addEventListener('click', () => openProject(project));
  body.append(create('h3', project.title), create('p', project.summary));
  if (project.tools?.length) {
    const tools = create('ul', undefined, 'project-tools');
    tools.setAttribute('aria-label', toolLabel);
    tools.append(...project.tools.map((tool) => create('li', tool)));
    body.append(tools);
  }
  body.append(open);
  article.append(banner, body);
  return article;
}

const normalize = (text) => text.toLocaleLowerCase(locale).normalize('NFKD').replace(/\p{Diacritic}/gu, '');
function renderProjects() {
  const query = normalize(search.value.trim());
  const matches = work.filter((project) => {
    const text = normalize([project.title, project.summary, project.question, project.domain, ...(project.tools ?? []), ...(project.meta ?? []), collectionNames.get(project.collection)].join(' '));
    return (!collection || project.collection === collection) &&
      (!domain.value || project.domain === domain.value) &&
      query.split(/\s+/).every((word) => text.includes(word));
  });
  const shown = matches.slice(0, limit);
  grid.replaceChildren(...(shown.length ? shown.map(makeCard) : [
    create('p', local('Tidak ada proyek yang cocok. Coba kata kunci atau filter lain.', 'No projects match. Try a different keyword or filter.'), 'empty')
  ]));
  $('portfolio-results').textContent = shown.length < matches.length
    ? local('Menampilkan ' + shown.length + ' dari ' + matches.length + ' proyek', 'Showing ' + shown.length + ' of ' + matches.length + ' projects')
    : matches.length + local(' proyek', matches.length === 1 ? ' project' : ' projects');
  more.hidden = shown.length === matches.length;
  if (!more.hidden) more.textContent = local('Tampilkan proyek lainnya', 'Show more projects');
}
function resetResults() {
  limit = pageSize;
  renderProjects();
}
chooseFrom(filters, 'collection', (value) => {
  collection = value;
  resetResults();
});
chooseFrom($('view-control'), 'view', (value) => grid.classList.toggle('list', value === 'list'));
domain.addEventListener('change', resetResults);
search.addEventListener('input', resetResults);
more.addEventListener('click', () => {
  const previouslyShown = limit;
  limit += pageSize;
  renderProjects();
  grid.children[previouslyShown]?.querySelector('button')?.focus({ preventScroll: true });
});
renderProjects();

const topics = {
  forecast: {
    title: local('Model mana yang paling akurat?', 'Which forecasting model is most accurate?'),
    unit: local('Kesalahan absolut rata-rata (MAE), juta rupiah', 'Mean absolute error (MAE), million rupiah'),
    max: 45,
    rows: [
      ['Naive', 41.98, local('Baseline naive memproyeksikan penjualan dari nilai terakhir. Puncak Desember membuat proyeksi terlalu tinggi di sebagian besar bulan.', 'The naive baseline uses the last observed sales figure. The December peak pushed forecasts too high for most months.')],
      ['Seasonal naive', 29.95, local('Seasonal naive mengikuti pola bulanan tahun sebelumnya. Kesalahannya mencerminkan kenaikan tren tahunan sekitar Rp30 juta yang belum tertangkap model.', 'Seasonal naive follows the previous year’s monthly pattern. It missed an upward annual trend of about Rp30 million.')],
      ['Holt–Winters', 7.66, local('Holt–Winters multiplikatif mencatat MAE terendah dan MAPE 2,20% pada studi peramalan penjualan.', 'Multiplicative Holt–Winters had the lowest MAE and a MAPE of 2.20% in this sales forecasting study.')],
    ],
    initial: 2,
    project: work.find(({ slug }) => slug.startsWith('Machine-Learning-Sales-Performance-')),
  },
  carbon: {
    title: local('Bagaimana emisi pertanian berubah?', 'How did agricultural emissions change?'),
    unit: local('Emisi pertanian Australia, MtCO₂e', 'Australian agricultural emissions, MtCO₂e'),
    max: 100,
    rows: [
      ['1990', 87.36, local('Tahun awal studi mencatat emisi pertanian sebesar 87,36 MtCO₂e.', 'Agricultural emissions were 87.36 MtCO₂e at the start of the study period.')],
      ['2024', 78.55, local('Emisi turun 10,1% dari 1990 hingga 2024, sementara pendapatan usaha tani meningkat 144,0%.', 'Emissions fell 10.1% from 1990 to 2024, while farm income rose 144.0%.')],
    ],
    initial: 1,
    project: work.find(({ slug }) => slug.startsWith('Machine-Learning-Food-Systems-')),
  },
};
const bars = $('source-bars');
const formatDecimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
let activeTopic = topics.forecast;
function renderChart(topicName) {
  activeTopic = topics[topicName];
  bars.closest('.source-chart').dataset.topic = topicName;
  $('source-chart-title').textContent = activeTopic.title;
  $('source-chart-unit').textContent = activeTopic.unit;
  const items = activeTopic.rows.map(([name, value, detail]) => {
    const item = button(undefined, 'bar-row');
    const track = create('span', undefined, 'bar-track');
    track.setAttribute('aria-hidden', 'true');
    const meter = create('span');
    meter.style.setProperty('--amount', (value / activeTopic.max * 100) + '%');
    track.append(meter);
    item.append(create('span', name, 'bar-label'), track, create('strong', formatDecimal.format(value), 'bar-value'));
    item.addEventListener('click', () => {
      selectButton(bars, item);
      $('chart-insight').textContent = detail;
    });
    return item;
  });
  bars.replaceChildren(...items);
  selectButton(bars, items[activeTopic.initial]);
  $('chart-insight').textContent = activeTopic.rows[activeTopic.initial][2];
}
chooseFrom($('chart-topics'), 'topic', renderChart);
$('chart-project').addEventListener('click', () => openProject(activeTopic.project));
renderChart('forecast');
