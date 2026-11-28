import { months, salesRows, projects, formatNumber, rupiah, sumColumn } from './data.js';
import { local, locale } from './locale.js';

const $ = (id) => document.getElementById(id);

function element(tag, { text, className, attrs = {} } = {}) {
  const item = document.createElement(tag);
  if (text !== undefined) item.textContent = text;
  if (className) item.className = className;
  for (const [name, value] of Object.entries(attrs)) item.setAttribute(name, value);
  return item;
}

function prepareCanvas(canvas) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  return { ctx, width, height };
}

function drawLine(ctx, points, color, height, fillColor) {
  if (fillColor) {
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, fillColor);
    gradient.addColorStop(1, 'transparent');
    ctx.beginPath();
    points.forEach(({ x, y }, i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.lineTo(points.at(-1).x, height);
    ctx.lineTo(points[0].x, height);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
  }
  ctx.beginPath();
  points.forEach(({ x, y }, i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function grid(ctx, width, height, color, rows, columns) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= rows; i += 1) {
    const y = .5 + (height - 1) * i / rows;
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  for (let i = 0; i < columns; i += 1) {
    const x = width * (i + .5) / columns;
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  ctx.stroke();
}

const million = local(' jt', 'M');
const thousand = local(' rb', 'K');
const metrics = {
  revenue: {
    column: 1, step: 50_000_000, legend: local('Pendapatan per bulan', 'Monthly revenue'),
    axis: (value) => formatNumber(value / 1_000_000) + million, value: rupiah
  },
  orders: {
    column: 2, step: 100, legend: local('Pesanan per bulan', 'Monthly orders'),
    axis: formatNumber, value: (value) => formatNumber(value) + local(' pesanan', value === 1 ? ' order' : ' orders')
  }
};
const chart = $('chart');
const pointButtons = $('points');
const tooltip = $('chart-tooltip');
let metricName = 'revenue';
let activePoint = -1;
let chartData;

function drawDashboard() {
  const { ctx, width, height } = prepareCanvas(chart);
  if (!width || !height) return;
  const { values, max } = chartData;
  grid(ctx, width, height, '#e5d9ec', 3, values.length);
  const points = values.map((value, i) => ({
    x: width * (i + .5) / values.length,
    y: .5 + (height - 1) * (1 - value / max)
  }));
  drawLine(ctx, points, '#735694', height, '#8667a833');
  points.forEach(({ x, y }, i) => {
    if (i === activePoint) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.strokeStyle = '#8667a888';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, i === activePoint ? 5.5 : 3, 0, Math.PI * 2);
    ctx.fillStyle = '#735694';
    ctx.fill();
  });

  tooltip.classList.toggle('is-visible', activePoint !== -1);
  if (activePoint !== -1) {
    const { x, y } = points[activePoint];
    tooltip.style.setProperty('--point-x', x + 'px');
    tooltip.style.setProperty('--point-y', y + 'px');
    tooltip.textContent = chartData.labels[activePoint] + ' · ' + metrics[metricName].value(values[activePoint]);
  }
}

function activatePoint(index) {
  if (activePoint === index) return;
  activePoint = index;
  drawDashboard();
}

function renderDashboard() {
  const count = Number($('period').value);
  const rows = salesRows.slice(-count);
  const totalRevenue = sumColumn(rows, 1);
  const totalOrders = sumColumn(rows, 2);
  $('total-revenue').textContent = rupiah(totalRevenue / 1_000_000) + million;
  $('total-revenue').title = rupiah(totalRevenue);
  $('total-orders').textContent = formatNumber(totalOrders);
  $('average-order').textContent = rupiah(Math.round(totalRevenue / totalOrders / 1000)) + thousand;
  $('average-order').title = rupiah(Math.round(totalRevenue / totalOrders));

  const metric = metrics[metricName];
  const labels = months.slice(-count);
  const values = rows.map((row) => row[metric.column]);
  const max = metric.step * 3 * Math.ceil(Math.max(...values) / (metric.step * 3));
  chartData = { labels, values, max };
  activePoint = -1;
  $('chart-axis').replaceChildren(...[1, 2 / 3, 1 / 3, 0].map((fraction) =>
    element('span', { text: metric.axis(Math.round(max * fraction)) })));
  $('chart-labels').replaceChildren(...labels.map((label) => element('span', { text: label })));
  $('chart-legend').textContent = metric.legend;
  pointButtons.replaceChildren(...labels.map((label, index) => {
    const item = element('button', { attrs: {
      type: 'button', 'aria-label': label + ' 2025, ' + metric.value(values[index])
    } });
    item.addEventListener('pointerenter', () => activatePoint(index));
    item.addEventListener('focus', () => activatePoint(index));
    item.addEventListener('click', () => activatePoint(index));
    item.addEventListener('blur', () => activatePoint(-1));
    return item;
  }));
  drawDashboard();
}

$('period').addEventListener('change', renderDashboard);
document.querySelectorAll('[data-metric]').forEach((button) => {
  button.addEventListener('click', () => {
    metricName = button.dataset.metric;
    document.querySelectorAll('[data-metric]').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    renderDashboard();
  });
});
pointButtons.addEventListener('pointerleave', () => activatePoint([...pointButtons.children].indexOf(document.activeElement)));
renderDashboard();
new ResizeObserver(drawDashboard).observe(chart);

const projectGrid = $('project-grid');
const filters = $('filters');
const search = $('search');
const dialog = $('case-dialog');
let category = 'all';
let currentProject;
const previewCanvases = new Map();

function drawPreview(canvas, project) {
  const { ctx, width, height } = prepareCanvas(canvas);
  if (!width || !height) return;
  const [, accent] = project.theme;
  const { values, visual } = project;
  grid(ctx, width, height, accent + '21', 4, 10);
  ctx.strokeStyle = accent;
  ctx.fillStyle = accent;
  if (visual === 'horizontal') {
    const left = width * .27;
    values.forEach((value, i) => {
      const y = 52 + i * (height - 62) / values.length;
      const maxBar = width * .62;
      ctx.fillStyle = accent + '24';
      ctx.fillRect(left, y, maxBar, 9);
      ctx.fillStyle = accent;
      ctx.fillRect(left, y, maxBar * value / 100, 9);
    });
    return;
  }

  const low = visual === 'line' ? 45 : 0;
  const high = visual === 'line' ? 145 : 100;
  const points = values.map((value, i) => ({
    x: width * (.08 + .84 * i / (values.length - 1)),
    y: height - 12 - (value - low) * (height - 53) / (high - low)
  }));
  if (visual === 'bars') {
    const barWidth = Math.min(23, width / values.length * .52);
    points.forEach(({x, y}) => {
      const gradient = ctx.createLinearGradient(0, y, 0, height);
      gradient.addColorStop(0, accent);
      gradient.addColorStop(1, accent + '45');
      ctx.fillStyle = gradient;
      const left = Math.max(0, Math.min(width - barWidth, x - barWidth / 2));
      ctx.fillRect(left, y, barWidth, height - y - 12);
    });
    return;
  }

  drawLine(ctx, points, accent, height, accent + (visual === 'area' ? '65' : '4e'));
  ctx.fillStyle = accent;
  points.forEach(({x, y}) => {
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });
}

const previewObserver = new ResizeObserver((entries) => {
  entries.forEach(({ target }) => {
    const project = previewCanvases.get(target);
    if (project) drawPreview(target, project);
  });
});

function projectCard(project) {
  const card = element('article', { className: 'project-card' });
  const visual = element('div', { className: 'card-visual' });
  visual.style.setProperty('--visual-bg', project.theme[0]);
  visual.style.setProperty('--visual-accent', project.theme[1]);
  const canvas = element('canvas', { attrs: { 'aria-hidden': 'true' } });
  visual.append(canvas, element('span', { text: project.category }));
  previewCanvases.set(canvas, project);
  previewObserver.observe(canvas);
  const body = element('div', { className: 'card-body' });
  const tags = element('ul', { className: 'card-tags', attrs: { 'aria-label': local('Perangkat', 'Tools') } });
  tags.append(...project.tools.map((tool) => element('li', { text: tool })));
  const button = element('button', {
    text: local('Buka studi kasus', 'Read case study'), className: 'card-open',
    attrs: { type: 'button', 'aria-label': local('Buka studi kasus ', 'Read case study: ') + project.title, 'aria-haspopup': 'dialog' }
  });
  button.addEventListener('click', () => openProject(project));
  body.append(element('h3', { text: project.title }), element('p', { text: project.description }), tags, button);
  card.append(visual, body);
  return card;
}

function renderProjects() {
  const query = search.value.toLocaleLowerCase(locale).trim();
  const matches = projects.filter((project) => {
    const searchable = [project.title, project.description, project.category, ...project.tools].join(' ').toLocaleLowerCase(locale);
    return (category === 'all' || project.filter === category) && searchable.includes(query);
  });
  previewObserver.disconnect();
  previewCanvases.clear();
  $('results').textContent = matches.length + local(' proyek', matches.length === 1 ? ' project' : ' projects');
  projectGrid.replaceChildren(...(matches.length
    ? matches.map(projectCard)
    : [element('p', { className: 'empty', text: local('Tidak ada proyek yang cocok. Coba kata kunci atau filter lain.', 'No projects match. Try a different keyword or filter.') })]));
}

filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  category = button.dataset.filter;
  [...filters.children].forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  renderProjects();
});
search.addEventListener('input', renderProjects);
renderProjects();

function buildTable(project) {
  const table = element('table');
  const caption = element('caption', { text: local('Data simulasi — ', 'Simulated data — ') + project.title });
  const header = element('thead');
  const headingRow = element('tr');
  headingRow.append(...project.columns.map((label) => element('th', { text: label, attrs: { scope: 'col' } })));
  header.append(headingRow);
  const body = element('tbody');
  for (const row of project.rows) {
    const line = element('tr');
    line.append(...row.map((value) => element('td', { text: typeof value === 'number' ? formatNumber(value) : value })));
    body.append(line);
  }
  table.append(caption, header, body);
  return table;
}

function openProject(project) {
  currentProject = project;
  $('case-category').textContent = project.category.toLocaleUpperCase(locale) + local(' · SIMULASI', ' · SIMULATION');
  $('case-title').textContent = project.title;
  $('case-description').textContent = project.description;
  $('case-highlight').textContent = project.highlight;
  $('case-content').replaceChildren(...[
    [local('Pertanyaan analisis', 'Analysis question'), project.question],
    [local('Metode', 'Method'), project.method],
    [local('Implikasi untuk keputusan', 'Implications for decision-making'), project.decision],
  ].flatMap(([title, body]) => [element('h3', { text: title }), element('p', { text: body })]));
  $('case-details').open = false;
  $('case-table').replaceChildren(buildTable(project));
  dialog.showModal();
  dialog.scrollTop = 0;
}

function escapeCsv(value) {
  const string = String(value);
  return /[",\r\n]/.test(string) ? '"' + string.replaceAll('"', '""') + '"' : string;
}

$('download').addEventListener('click', () => {
  const csv = [currentProject.fields, ...currentProject.rows].map((row) => row.map(escapeCsv).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\ufeff', csv, '\r\n'], { type: 'text/csv;charset=utf-8' }));
  const link = element('a', { attrs: { href: url, download: currentProject.id + local('-simulasi.csv', '-simulation.csv') } });
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const outsideDialog = (event) => {
  const rect = dialog.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX > rect.right ||
    event.clientY < rect.top || event.clientY > rect.bottom;
};
let pointerStartedOutside = false;
dialog.addEventListener('pointerdown', (event) => {
  pointerStartedOutside = event.target === dialog && outsideDialog(event);
});
dialog.addEventListener('click', (event) => {
  if (pointerStartedOutside && event.target === dialog && outsideDialog(event)) dialog.close();
  pointerStartedOutside = false;
});
