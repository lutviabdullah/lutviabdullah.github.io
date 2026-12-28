#!/usr/bin/env node
/**
 * Notion -> GitHub Pages Portfolio Full-Sync Script (Hardened)
 * ------------------------------------------------------------
 * Fetches the live public Notion page:
 *   https://trail-syringa-042.notion.site/Portfolio-in-Data-Analytics-c0369d3a6f4482e3bf98815a30e076fc
 * and writes structured JSON to data/portfolio.json with fail-safe validation.
 *
 * Requirements: Node.js 18+ (zero external npm packages required, no API key needed).
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(ROOT_DIR, "data", "portfolio.json");

const NOTION_SITE = process.env.NOTION_SITE || "https://trail-syringa-042.notion.site";
const ROOT_PAGE_ID = process.env.NOTION_PAGE_ID || "c0369d3a-6f44-82e3-bf98-815a30e076fc";
const NOTION_SOURCE_URL = `${NOTION_SITE}/Portfolio-in-Data-Analytics-${ROOT_PAGE_ID.replace(/-/g, "")}`;
const MIN_EXPECTED_PROJECTS = 10;

const KNOWN_COLLECTIONS = {
  featured: { blockId: "14069d3a-6f44-83e5-8b27-81958101e0fc", label: "Featured" },
  skills: { blockId: "13669d3a-6f44-8207-ab04-01267400300d", label: "Skills & Tools" },
  ml: { blockId: "3fc69d3a-6f44-8046-a90c-ef580f86a556", label: "AI & ML" },
  dashboards: { blockId: "3f569d3a-6f44-8089-b5e8-c515218a26b0", label: "Dashboards" },
  excel: { blockId: "3f569d3a-6f44-80bc-8205-d6f292a24539", label: "Excel" },
  sql: { blockId: "3f569d3a-6f44-80c2-9b4d-cc4ca749c5b5", label: "SQL" },
  certifications: { blockId: "60a69d3a-6f44-82eb-8155-01d1579c9351", label: "Certifications" }
};

/* ---------- Notion Helpers ---------- */

function unwrap(rec) {
  return rec?.value?.value || rec?.value || null;
}

function richTextToPlain(rt) {
  if (!Array.isArray(rt)) return "";
  return rt.map((seg) => (Array.isArray(seg) ? seg[0] || "" : "")).join("").trim();
}

function extractLinks(rt) {
  if (!Array.isArray(rt)) return [];
  const out = [];
  for (const seg of rt) {
    if (!Array.isArray(seg)) continue;
    const text = (seg[0] || "").trim();
    const mods = seg[1] || [];
    for (const m of mods) {
      if (Array.isArray(m) && m[0] === "a" && m[1]) {
        out.push({ text, url: m[1] });
      }
    }
  }
  return out;
}

function notionPageUrl(id, title = "") {
  const cleanId = id.replace(/-/g, "");
  const slug = title
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug ? `${NOTION_SITE}/${slug}-${cleanId}` : `${NOTION_SITE}/${cleanId}`;
}

async function notionPost(endpoint, body) {
  const res = await fetch(`${NOTION_SITE}/api/v3/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "lutviabdullah-portfolio-sync/1.1"
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000)
  });
  if (!res.ok) {
    throw new Error(`Notion API ${endpoint} failed with HTTP ${res.status}`);
  }
  return res.json();
}

async function loadPageChunks(pageId, maxPages = 15) {
  let cursor = { stack: [] };
  const blocks = {};
  const collections = {};
  const views = {};

  for (let i = 0; i < maxPages; i++) {
    const data = await notionPost("loadCachedPageChunkV2", {
      page: { id: pageId },
      limit: 100,
      cursor,
      verticalColumns: false
    });
    const rm = data.recordMap || {};
    Object.assign(blocks, rm.block || {});
    Object.assign(collections, rm.collection || {});
    Object.assign(views, rm.collection_view || {});
    if (!data.cursor?.stack?.length) break;
    cursor = data.cursor;
  }
  return { blocks, collections, views };
}

async function queryCollectionRows(collectionId, viewId, spaceId) {
  const data = await notionPost("queryCollection?src=initial_load", {
    source: { type: "collection", id: collectionId, spaceId },
    collectionView: { id: viewId, spaceId },
    loader: {
      type: "reducer",
      reducers: {
        collection_group_results: { type: "results", limit: 150 }
      },
      searchQuery: "",
      userTimeZone: "Asia/Jakarta"
    }
  });

  const blockIds =
    data.result?.reducerResults?.collection_group_results?.blockIds || [];
  const blocks = data.recordMap?.block || {};
  const col = unwrap(data.recordMap?.collection?.[collectionId]);
  const schema = col?.schema || {};

  return blockIds
    .map((id) => {
      const b = unwrap(blocks[id]);
      if (!b) return null;
      const props = parseBlockProperties(b.properties || {}, schema);
      const title = props.Name || props.title || richTextToPlain(b.properties?.title);
      if (!title) return null;
      return {
        id: b.id,
        title: title.trim(),
        url: notionPageUrl(b.id, title),
        createdTime: b.created_time || null,
        lastEditedTime: b.last_edited_time || null,
        properties: props
      };
    })
    .filter(Boolean);
}

function parseBlockProperties(rawProps, schema) {
  const out = {};
  for (const [key, val] of Object.entries(rawProps)) {
    const def = schema[key];
    const name = def?.name || key;
    if (def?.type === "date") {
      const dateObj = val?.[0]?.[1]?.[0]?.[1];
      out[name] = dateObj?.start_date || richTextToPlain(val);
    } else if (def?.type === "multi_select") {
      const joined = richTextToPlain(val);
      out[name] = joined ? joined.split(",").map((s) => s.trim()).filter(Boolean) : [];
    } else if (def?.type === "checkbox") {
      out[name] = richTextToPlain(val) === "Yes";
    } else {
      out[name] = richTextToPlain(val);
    }
  }
  return out;
}

async function fetchPageSnippet(pageId) {
  try {
    const { blocks } = await loadPageChunks(pageId, 1);
    const root = unwrap(blocks[pageId]);
    if (!root) return { summary: "", externalLinks: [] };
    const texts = [];
    const externalLinks = [];
    for (const cid of (root.content || []).slice(0, 12)) {
      const cb = unwrap(blocks[cid]);
      if (!cb) continue;
      const txt = richTextToPlain(cb.properties?.title);
      if (txt && ["text", "callout", "quote", "bulleted_list"].includes(cb.type)) {
        texts.push(txt);
      }
      for (const l of extractLinks(cb.properties?.title)) {
        if (/^https?:\/\//.test(l.url) && !l.url.includes("notion.site")) {
          externalLinks.push(l);
        }
      }
      if (cb.type === "bookmark" && cb.properties?.link) {
        const u = richTextToPlain(cb.properties.link);
        const t = richTextToPlain(cb.properties.title) || u;
        if (/^https?:\/\//.test(u)) externalLinks.push({ text: t, url: u });
      }
    }
    const combined = texts.join(" ").replace(/\s+/g, " ").trim();
    return {
      summary: combined.length > 220 ? `${combined.slice(0, 217).trim()}…` : combined,
      externalLinks
    };
  } catch {
    return { summary: "", externalLinks: [] };
  }
}

/* ---------- Curated Enrichments for Existing Projects (merged by Notion ID) ---------- */
const CURATED_METRICS = {
  "3e469d3a-6f44-800c-8a0b-f4ef1b5f5beb": { metric: "2.84 / 5 rating", tools: ["Python", "Excel"], desc: "10-city satisfaction & NPS churn diagnostics; flagged Yogyakarta (Rp80M+, −80 NPS) vs Denpasar (+28.6)." },
  "3e469d3a-6f44-80ac-8047-d1c1dea87b08": { metric: "Rp150k AOV", tools: ["Python", "Excel"], desc: "Margin optimization, ARIMA daily forecast, Instagram Ads (84 orders), and email/WA (~26% margin) analysis." },
  "3de69d3a-6f44-808b-a272-ea6173abd002": { metric: "428 records", tools: ["DAMA-DMBOK", "Python", "Google Sheets"], desc: "DAMA-DMBOK procedures, RACI, RBAC, metadata dictionary, audit logs, and Google Sheets early-warning dashboard." },
  "3e469d3a-6f44-8036-afc1-e0549e3bc3d8": { metric: "77.27% acc.", tools: ["Python", "scikit-learn", "SVM"], desc: "Linear SVM diabetes classification on PIMA dataset (768 records, StandardScaler, single-row inference demo).", extraUrl: { label: "GitHub", url: "https://github.com/lutviabdullah/MLDiabetes" } },
  "3dd69d3a-6f44-802c-884b-c3b839542840": { metric: "r = 0.88", tools: ["Python", "Agile Scrum"], desc: "2023–2025 Coffee Shop X loyalty analysis; frequency tiers & checkout bundles targeting +20–25% 12-mo CLV." },
  "3d969d3a-6f44-80ec-a202-c45d268ce0d2": { metric: "16.14% beef", tools: ["Power BI", "SQL Server", "Python"], desc: "Power BI nutrition standardization and star-schema model linking dietary intake to PHQ-9 & GAD-7." },
  "21c69d3a-6f44-8278-944d-01e7a9ac610e": { metric: "−40% plastic", tools: ["Excel", "Python", "Jira"], desc: "Pilah Sampah waste-sorting ESG tracking and National Waste Campaign across >500 Lion Super Indo colleagues." },
  "a7d69d3a-6f44-8386-b709-019d95eb841b": { metric: "320+ network", tools: ["IFRS S1", "Python", "SQL"], desc: "Cross-border MY–ID stakeholder coordination, 100% env. compliance, circular standards, and IFRS S1 (70%)." },
  "3f569d3a-6f44-800d-b155-d864677c5ab3": { metric: "155 menu items", tools: ["EDA", "Classification", "MERL"], desc: "Pricing tiers, seasonal popularity, cross-selling, classification evaluation, and circular organic-waste strategy." },
  "3ee69d3a-6f44-80c9-ae57-e5d5c2af3e59": { metric: "Rp237.7M", tools: ["SQL", "Databricks", "Python"], desc: "30,000+ POS records over 10 months; QRIS (~70% revenue) vs cash and top SKU rankings on Databricks.", extraUrl: { label: "Databricks", url: "https://dbc-9705a9bc-09e5.cloud.databricks.com/editor/queries/1586581741834038?o=7474655614162737" } },
  "3e769d3a-6f44-8082-bff1-d1cd348e59cf": { metric: "r = 0.924", tools: ["Python", "Excel", "OLS"], desc: "36-month OLS regression (~19% YoY growth, US$130k→>US$225k, US$4,530 lift per promoted product)." },
  "3fc69d3a-6f44-8036-8740-ed6f4f362303": { metric: "−63.1% carbon", tools: ["Python", "Panel Data"], desc: "245 Australian region-year records (1990–2024) + 2029 projections; +144% farm income vs −10.1% emissions." },
  "3fc69d3a-6f44-8044-82b8-dbb6fb4b39c1": { metric: "2.20% MAPE", tools: ["Holt–Winters", "Time-Series"], desc: "Multiplicative Holt–Winters (Rp7.66M MAE) vs Seasonal Naive & Naive baselines for 2026 forecasts." },
  "3fc69d3a-6f44-8029-aa50-f37213794aab": { metric: "119 / 154 test", tools: ["Python", "StandardScaler", "SVM"], desc: "Data quality audit, glucose/BMI separation, StandardScaler, and Linear SVM benchmark (77.27% test accuracy)." },
  "3f469d3a-6f44-8078-9f3c-f4ebbd30031f": { metric: "3k–4k units/reg", tools: ["Excel", "Tableau"], desc: "Regional revenue, order value, and volume benchmark (tablets, laptops, printers led; Store D topped Central)." },
  "3f469d3a-6f44-8014-bab9-d31fbae6a899": { metric: "22 days mode", tools: ["Excel", "Tableau"], desc: "Tracks workload, project success, duration (22, 27, 35 days), and open tasks across Marketing, Training & Support." },
  "3f569d3a-6f44-80cf-8f46-e0c296cccdd9": { metric: "5.05M units", tools: ["Excel", "Tableau"], desc: "Global consumer goods revenue (>1.32B), profit (391.2M), and AOV spikes (2010–2017) led by Sub-Saharan Africa & Europe." },
  "3f569d3a-6f44-8038-a540-da820cdd711c": { metric: "10 months", tools: ["SQL", "Databricks"], desc: "SQL time-series aggregation and menu ranking over canteen POS records for inventory and financial planning.", extraUrl: { label: "Databricks", url: "https://dbc-9705a9bc-09e5.cloud.databricks.com/editor/queries/1586581741834038?o=7474655614162737" } },
  "44169d3a-6f44-80b0-bfcc-e9faf36922ef": { metric: "16.52% conv.", tools: ["PostgreSQL", "Looker Studio", "Google Sheets"], desc: "End-to-end funnel analysis of 5,000 visitors ($87,975 revenue, 826 orders, $106.51 AOV, 13.47 min journey) across email, paid_ads, organic, and social channels.", extraLinks: [{ label: "Looker Studio", url: "https://lookerstudio.google.com/reporting/15f93cb3-831e-4421-878b-ae1414df0bf8/page/HZ6FG" }, { label: "GitHub SQL", url: "https://github.com/lutviabdullah/SQL" }] },
  "44169d3a-6f44-80e6-bfff-f668f640e2aa": { metric: "25 subj. LMM", tools: ["R", "LMM", "Predictive Coding"], desc: "Reproducible auditory oddball Mismatch Negativity (MMN) R pipeline (run_all.R) fitting Linear Mixed-Effects Models linking surprisal to ERP amplitude.", extraLinks: [{ label: "GitHub", url: "https://github.com/lutviabdullah/cognitive-neuroscience" }] },
  "44169d3a-6f44-8056-93c0-d1a49dcc9978": { metric: "0.898 AUC", tools: ["R", "lme4", "OASIS MRI"], desc: "Leakage-free dual-cohort dementia prediction across 608 OASIS MRI scans; subject-grouped CV fixed +0.075 RF inflation and lme4 tracked 2x faster nWBV atrophy.", extraLinks: [{ label: "GitHub", url: "https://github.com/lutviabdullah/neuroscience-machine-learning" }] }
};

/* ---------- Section Extractors ---------- */

function findBlocksUnderHeading(rootContent, blocks, headingMatch) {
  const result = [];
  let capturing = false;
  for (const id of rootContent) {
    const b = unwrap(blocks[id]);
    if (!b) continue;
    const text = richTextToPlain(b.properties?.title);
    const isHeading = ["header", "sub_header", "sub_sub_header"].includes(b.type);
    if (isHeading && headingMatch.test(text)) {
      capturing = true;
      continue;
    }
    if (capturing && (isHeading || b.type === "divider")) {
      if (result.length > 0) break;
    }
    if (capturing) result.push(b);
  }
  return result;
}

function extractServices(blocks) {
  const services = [];
  for (const rec of Object.values(blocks)) {
    const b = unwrap(rec);
    if (!b || b.type !== "callout" || !Array.isArray(b.content)) continue;
    const children = b.content.map((id) => unwrap(blocks[id])).filter(Boolean);
    if (children.length < 3) continue;
    const firstNum = richTextToPlain(children[0].properties?.title);
    const headingBlock = children.find((c) => c.type === "sub_sub_header");
    if (!/^\d{2}$/.test(firstNum) || !headingBlock) continue;

    const title = richTextToPlain(headingBlock.properties?.title);
    const descBlock = children.find(
      (c) =>
        c.type === "text" &&
        c.id !== children[0].id &&
        !/^features:?$/i.test(richTextToPlain(c.properties?.title)) &&
        richTextToPlain(c.properties?.title).length > 15
    );
    const features = children
      .filter((c) => c.type === "bulleted_list")
      .map((c) => richTextToPlain(c.properties?.title))
      .filter(Boolean);

    services.push({
      number: firstNum,
      title,
      description: descBlock ? richTextToPlain(descBlock.properties?.title) : "",
      features
    });
  }
  return services.sort((a, b) => a.number.localeCompare(b.number));
}

async function extractToggleData(blocks, toggleTitleRegex) {
  const toggle = Object.values(blocks)
    .map(unwrap)
    .find((b) => b?.type === "toggle" && toggleTitleRegex.test(richTextToPlain(b.properties?.title)));
  if (!toggle) return { texts: [], links: [], bullets: [] };

  const { blocks: tBlocks } = await loadPageChunks(toggle.id, 3);
  const all = { ...blocks, ...tBlocks };
  const texts = [];
  const links = [];
  const bullets = [];

  function walk(id) {
    const b = unwrap(all[id]);
    if (!b) return;
    const txt = richTextToPlain(b.properties?.title);
    if (b.id !== toggle.id && txt) {
      if (b.type === "bulleted_list") bullets.push(txt);
      else if (["text", "quote", "callout"].includes(b.type)) texts.push(txt);
      for (const l of extractLinks(b.properties?.title)) {
        links.push({ label: l.text || txt, url: l.url });
      }
      if (b.type === "bookmark" && b.properties?.link) {
        links.push({ label: txt || richTextToPlain(b.properties.link), url: richTextToPlain(b.properties.link) });
      }
    }
    for (const cid of b.content || []) walk(cid);
  }
  walk(toggle.id);
  return { texts, links, bullets };
}

/* ---------- Main Sync Pipeline ---------- */

async function sync() {
  console.log(`[sync-notion] Fetching root page ${ROOT_PAGE_ID} from ${NOTION_SITE}...`);
  const { blocks, views } = await loadPageChunks(ROOT_PAGE_ID, 15);
  const root = unwrap(blocks[ROOT_PAGE_ID]);
  if (!root) throw new Error("Failed to load Notion root page.");

  const spaceId = root.space_id || "abf4a724-99b9-4b05-aae7-decd9126e5ba";
  const rootContent = root.content || [];

  const cvMap = new Map();
  for (const rec of Object.values(blocks)) {
    const b = unwrap(rec);
    if (b?.type === "collection_view" && b.collection_id) {
      const viewList = (b.view_ids || [])
        .map((vid) => {
          const vw = unwrap(views[vid]);
          return { id: vid, name: (vw?.name || "").trim(), type: vw?.type || "gallery" };
        });
      cvMap.set(b.id, { collectionId: b.collection_id, views: viewList });
    }
  }

  // 1. Extract email safely (prioritize explicit mailto: links over free-text regex)
  let email = "lutvi.abd88@gmail.com";
  let foundMailto = false;
  for (const rec of Object.values(blocks)) {
    const b = unwrap(rec);
    if (!b?.properties?.title) continue;
    for (const l of extractLinks(b.properties.title)) {
      if (l.url.startsWith("mailto:")) {
        email = l.url.replace(/^mailto:/i, "").trim();
        foundMailto = true;
      }
    }
    if (!foundMailto) {
      const plain = richTextToPlain(b.properties.title);
      const m = plain.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
      if (m && /lutvi/i.test(m[0])) email = m[0];
    }
  }

  // 2. Read me & Visit me toggles
  const readme = await extractToggleData(blocks, /read me/i);
  const visitMe = await extractToggleData(blocks, /visit me/i);

  // 3. Query all project databases
  const projects = [];
  const seenIds = new Set();

  async function pullProjectDb(category, blockId) {
    const info = cvMap.get(blockId);
    if (!info || !info.views.length) return;
    const rows = await queryCollectionRows(info.collectionId, info.views[0].id, spaceId);
    for (const row of rows) {
      if (seenIds.has(row.id)) continue;
      seenIds.add(row.id);

      const curated = CURATED_METRICS[row.id] || null;
      const domain = row.properties.Domain || (Array.isArray(row.properties.Tags) ? row.properties.Tags.join(" · ") : "");
      let desc = curated?.desc || "";
      let extraLinks = Array.isArray(curated?.extraLinks)
        ? [...curated.extraLinks]
        : curated?.extraUrl
          ? [curated.extraUrl]
          : [];

      if (!desc) {
        const snippet = await fetchPageSnippet(row.id);
        desc = snippet.summary || `Documented ${KNOWN_COLLECTIONS[category]?.label || category} case study in Notion.`;
        for (const el of snippet.externalLinks.slice(0, 1)) {
          extraLinks.push({ label: el.text.slice(0, 24) || "Link", url: el.url });
        }
      }

      const dateStr =
        row.properties.Date ||
        (row.createdTime ? new Date(row.createdTime).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "");

      projects.push({
        id: row.id,
        category,
        categoryLabel: KNOWN_COLLECTIONS[category]?.label || category,
        domain: domain || KNOWN_COLLECTIONS[category]?.label || category,
        metric: curated?.metric || dateStr || KNOWN_COLLECTIONS[category]?.label,
        title: row.title,
        description: desc,
        tools: curated?.tools || (Array.isArray(row.properties.Tags) && row.properties.Tags.length ? row.properties.Tags : [KNOWN_COLLECTIONS[category]?.label]),
        url: row.url,
        extraLinks,
        lastEditedTime: row.lastEditedTime
      });
    }
  }

  await pullProjectDb("featured", KNOWN_COLLECTIONS.featured.blockId);
  await pullProjectDb("ml", KNOWN_COLLECTIONS.ml.blockId);
  await pullProjectDb("dashboards", KNOWN_COLLECTIONS.dashboards.blockId);
  await pullProjectDb("excel", KNOWN_COLLECTIONS.excel.blockId);
  await pullProjectDb("sql", KNOWN_COLLECTIONS.sql.blockId);

  // 4. Standalone Study Case Decks
  const deckBlocks = findBlocksUnderHeading(rootContent, blocks, /study case.*deck/i);
  for (const b of deckBlocks) {
    if (b.type !== "page" || seenIds.has(b.id)) continue;
    seenIds.add(b.id);
    const title = richTextToPlain(b.properties?.title);
    if (!title) continue;
    projects.push({
      id: b.id,
      category: "decks",
      categoryLabel: "Decks",
      domain: "Case Study Deck",
      metric: "Deck + Notebook",
      title,
      description: `Presentation deck and companion analytical notebook for ${title}.`,
      tools: ["PDF Deck", "Jupyter"],
      url: notionPageUrl(b.id, title),
      extraLinks: [],
      lastEditedTime: b.last_edited_time || null
    });
  }

  // 4b. Standalone R Programming Projects
  const rBlocks = findBlocksUnderHeading(rootContent, blocks, /^r programming/i);
  for (const b of rBlocks) {
    if (b.type !== "page" || seenIds.has(b.id)) continue;
    seenIds.add(b.id);
    const title = richTextToPlain(b.properties?.title);
    if (!title) continue;
    const curated = CURATED_METRICS[b.id] || null;
    let desc = curated?.desc || "";
    let extraLinks = Array.isArray(curated?.extraLinks)
      ? [...curated.extraLinks]
      : curated?.extraUrl
        ? [curated.extraUrl]
        : [];
    if (!desc) {
      const snippet = await fetchPageSnippet(b.id);
      desc = snippet.summary || `Documented R Programming case study for ${title}.`;
      for (const el of snippet.externalLinks.slice(0, 1)) {
        extraLinks.push({ label: el.text.slice(0, 24) || "Link", url: el.url });
      }
    }
    projects.push({
      id: b.id,
      category: "r",
      categoryLabel: "R Programming",
      domain: "Neuroscience & R",
      metric: curated?.metric || "R Pipeline",
      title,
      description: desc,
      tools: curated?.tools || ["R", "Statistics"],
      url: notionPageUrl(b.id, title),
      extraLinks,
      lastEditedTime: b.last_edited_time || null
    });
  }

  // 5. Skills & Tools
  const skillsInfo = cvMap.get(KNOWN_COLLECTIONS.skills.blockId);
  const coreSkills = [];
  const toolsTech = [];
  if (skillsInfo && skillsInfo.views.length) {
    const rows = await queryCollectionRows(skillsInfo.collectionId, skillsInfo.views[0].id, spaceId);
    const seenSkillIds = new Set();
    for (const row of rows) {
      if (seenSkillIds.has(row.id)) continue;
      seenSkillIds.add(row.id);
      const tag = (row.properties.Tag || "").trim();
      const item = {
        id: row.id,
        name: row.title,
        tag,
        domain: row.properties.Domain || "",
        featured: Boolean(row.properties.Featured),
        url: row.url
      };
      if (/^skill/i.test(tag)) coreSkills.push(item);
      else if (/^tool/i.test(tag)) toolsTech.push(item);
    }
  }

  // 6. Certifications & Achievements (including nested subpages like R Programming)
  const certsInfo = cvMap.get(KNOWN_COLLECTIONS.certifications.blockId);
  const certifications = [];
  if (certsInfo && certsInfo.views.length) {
    const rows = await queryCollectionRows(certsInfo.collectionId, certsInfo.views[0].id, spaceId);
    for (const row of rows) {
      let summary = "";
      const subpages = [];
      try {
        const { blocks: cBlocks } = await loadPageChunks(row.id, 1);
        const cRoot = unwrap(cBlocks[row.id]);
        const cTexts = [];
        for (const cid of (cRoot?.content || []).slice(0, 12)) {
          const cb = unwrap(cBlocks[cid]);
          if (!cb) continue;
          const txt = richTextToPlain(cb.properties?.title);
          if (cb.type === "page" && txt) {
            subpages.push({ title: txt, url: notionPageUrl(cb.id, txt) });
          } else if (txt && ["text", "callout", "quote"].includes(cb.type)) {
            cTexts.push(txt);
          }
        }
        const combined = cTexts.join(" ").replace(/\s+/g, " ").trim();
        summary = combined.length > 220 ? `${combined.slice(0, 217).trim()}…` : combined;
      } catch {
        /* ignore transient subpage lookup errors */
      }
      certifications.push({
        id: row.id,
        title: row.title,
        issued: row.properties.Issued || "",
        summary,
        subpages,
        url: row.url
      });
    }
  }

  // 7. Sample Work PDFs
  const sampleBlocks = findBlocksUnderHeading(rootContent, blocks, /^sample work/i);
  const sampleWork = [];
  for (const b of sampleBlocks) {
    const fullText = richTextToPlain(b.properties?.title).replace(/^[^\w]+/, "").trim();
    const lks = extractLinks(b.properties?.title);
    if (lks.length) {
      const label = fullText.split(":")[0].trim() || lks[0].text;
      sampleWork.push({ label, fileLabel: lks[0].text, url: lks[0].url });
    }
  }

  // 8. Learn Data Analytics links
  const learnBlocks = findBlocksUnderHeading(rootContent, blocks, /^learn data analytics/i);
  const learningResources = [];
  for (const b of learnBlocks) {
    const fullText = richTextToPlain(b.properties?.title).replace(/^\d+\)\.\s*/, "").trim();
    const lks = extractLinks(b.properties?.title);
    if (lks.length) {
      const topic = fullText.split("→")[0].trim() || lks[0].text;
      learningResources.push({ topic, label: lks[0].text, url: lks[0].url });
    }
  }

  // 8b. Library : Data Analytics & Game Theory
  const libraryBlocks = findBlocksUnderHeading(rootContent, blocks, /^library\s*:/i);
  const libraryResources = [];
  for (const b of libraryBlocks) {
    if (b.type !== "page") continue;
    const title = richTextToPlain(b.properties?.title);
    if (!title) continue;
    libraryResources.push({
      id: b.id,
      title,
      url: notionPageUrl(b.id, title)
    });
  }

  // 9. What I offer (Services)
  const services = extractServices(blocks);

  // 10. Assemble final portfolio.json
  const heroTextBlock = rootContent
    .map((id) => unwrap(blocks[id]))
    .find((b) => b?.type === "text" && richTextToPlain(b.properties?.title).length > 120);

  const heroOverview = heroTextBlock ? richTextToPlain(heroTextBlock.properties?.title) : "";
  const bioParagraph =
    readme.texts.filter((t) => t.length > 40).join("\n\n") ||
    heroOverview ||
    "Health & Sustainability Data Scientist specializing in predictive analytics, decision intelligence, and behavioral systems—bridging biomedical sciences, public health, policy, and the circular economy.";

  const cleanedSocialLinks = visitMe.links.map((item) => {
    if (/orcid\.org/i.test(item.url)) return { label: "ORCID", url: item.url };
    if (/^https?:\/\/beacons\.ai\//i.test(item.url)) return { label: "Digital Health Portfolio (Beacons)", url: item.url };
    return item;
  });

  const payload = {
    meta: {
      sourceUrl: NOTION_SOURCE_URL,
      pageId: ROOT_PAGE_ID,
      spaceId,
      lastSyncedAt: new Date().toISOString(),
      counts: {
        projects: projects.length,
        coreSkills: coreSkills.length,
        tools: toolsTech.length,
        certifications: certifications.length,
        services: services.length,
        sampleWork: sampleWork.length,
        learningResources: learningResources.length,
        libraryResources: libraryResources.length
      }
    },
    profile: {
      name: "Lutvi Abdullah",
      nickname: "Upi",
      location: "Jakarta, Indonesia",
      email,
      heroOverview,
      bio: bioParagraph,
      notionUrl: NOTION_SOURCE_URL,
      linkedinUrl: "https://www.linkedin.com/in/lutviabdullah/",
      githubUrl: "https://github.com/lutviabdullah",
      tableauUrl: "https://public.tableau.com/app/profile/lutvi.abdullah/vizzes",
      instagramUrl: "https://www.instagram.com/lutviabd/",
      orcidUrl: "https://orcid.org/0000-0001-7950-6167",
      socialLinks: cleanedSocialLinks
    },
    projects,
    skills: {
      core: coreSkills,
      tools: toolsTech
    },
    certifications,
    services,
    sampleWork,
    learningResources,
    libraryResources,
    notionExperienceNotes: readme.bullets
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });

  // Read existing portfolio.json for fail-safe threshold and diff checks
  let existing = null;
  try {
    const existingRaw = await fs.readFile(OUTPUT_PATH, "utf-8");
    existing = JSON.parse(existingRaw);
  } catch {
    existing = null;
  }

  const forceWrite = process.env.FORCE_WRITE === "1";
  const prevProjectCount = existing?.projects?.length || 0;

  // Fail-safe guard: abort if Notion returned empty/severely truncated project data
  if (!forceWrite) {
    if (projects.length < MIN_EXPECTED_PROJECTS) {
      throw new Error(
        `[fail-safe] Aborting write: fetched only ${projects.length} projects (minimum expected: ${MIN_EXPECTED_PROJECTS}). Notion schema may have changed.`
      );
    }
    if (prevProjectCount > 0 && projects.length < Math.floor(prevProjectCount * 0.5)) {
      throw new Error(
        `[fail-safe] Aborting write: project count dropped sharply from ${prevProjectCount} to ${projects.length}. Set FORCE_WRITE=1 to override.`
      );
    }
  }

  const stripTimestamp = (obj) => {
    const clone = JSON.parse(JSON.stringify(obj));
    if (clone?.meta) delete clone.meta.lastSyncedAt;
    return JSON.stringify(clone);
  };

  const changed = !existing || stripTimestamp(existing) !== stripTimestamp(payload);

  if (changed || forceWrite) {
    await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf-8");
    console.log("[sync-notion] Updated data/portfolio.json with fresh Notion content.");
  } else {
    console.log("[sync-notion] No Notion content changes detected; keeping existing data/portfolio.json.");
  }

  console.log("[sync-notion] Counts:", JSON.stringify(payload.meta.counts));
  console.log("[sync-notion] Email:", payload.profile.email);
  console.log("[sync-notion] Output:", OUTPUT_PATH);
}

sync().catch((err) => {
  console.error("[sync-notion] Sync failed:", err);
  process.exit(1);
});