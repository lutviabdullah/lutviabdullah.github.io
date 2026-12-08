/**
 * Optional Real-Time Cloudflare Worker Proxy (Zero-Delay Live Sync)
 * -----------------------------------------------------------------
 * Deploy this file to Cloudflare Workers (Free Tier: 100k req/day) and paste
 * the worker URL into LIVE_SYNC_URL inside script.js to get instant (<60s cache)
 * live updates directly from Notion without waiting for GitHub Actions.
 */

const NOTION_SITE = "https://trail-syringa-042.notion.site";
const ROOT_PAGE_ID = "c0369d3a-6f44-82e3-bf98-815a30e076fc";

const COLLECTIONS = [
  { key: "featured", label: "Featured", blockId: "14069d3a-6f44-83e5-8b27-81958101e0fc" },
  { key: "ml", label: "AI & ML", blockId: "3fc69d3a-6f44-8046-a90c-ef580f86a556" },
  { key: "dashboards", label: "Dashboards", blockId: "3f569d3a-6f44-8089-b5e8-c515218a26b0" },
  { key: "excel", label: "Excel", blockId: "3f569d3a-6f44-80bc-8205-d6f292a24539" },
  { key: "sql", label: "SQL", blockId: "3f569d3a-6f44-80c2-9b4d-cc4ca749c5b5" }
];
const SKILLS_BLOCK_ID = "13669d3a-6f44-8207-ab04-01267400300d";
const CERTS_BLOCK_ID = "60a69d3a-6f44-82eb-8155-01d1579c9351";

const unwrap = (r) => r?.value?.value || r?.value || null;
const plain = (rt) => (Array.isArray(rt) ? rt.map((s) => s?.[0] || "").join("").trim() : "");
const links = (rt) => {
  if (!Array.isArray(rt)) return [];
  const out = [];
  for (const s of rt) {
    for (const m of s?.[1] || []) if (m?.[0] === "a" && m[1]) out.push({ text: (s[0] || "").trim(), url: m[1] });
  }
  return out;
};
const pageUrl = (id, title = "") => {
  const clean = id.replace(/-/g, "");
  const slug = title.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return slug ? `${NOTION_SITE}/${slug}-${clean}` : `${NOTION_SITE}/${clean}`;
};

async function notionPost(endpoint, body) {
  const res = await fetch(`${NOTION_SITE}/api/v3/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}

async function queryRows(collectionId, viewId, spaceId) {
  const data = await notionPost("queryCollection?src=initial_load", {
    source: { type: "collection", id: collectionId, spaceId },
    collectionView: { id: viewId, spaceId },
    loader: {
      type: "reducer",
      reducers: { collection_group_results: { type: "results", limit: 150 } },
      searchQuery: "",
      userTimeZone: "Asia/Jakarta"
    }
  });
  const ids = data.result?.reducerResults?.collection_group_results?.blockIds || [];
  const blocks = data.recordMap?.block || {};
  const schema = unwrap(data.recordMap?.collection?.[collectionId])?.schema || {};
  return ids
    .map((id) => {
      const b = unwrap(blocks[id]);
      if (!b) return null;
      const props = {};
      for (const [k, v] of Object.entries(b.properties || {})) {
        const def = schema[k];
        const name = def?.name || k;
        if (def?.type === "multi_select") props[name] = plain(v).split(",").map((s) => s.trim()).filter(Boolean);
        else if (def?.type === "date") props[name] = v?.[0]?.[1]?.[0]?.[1]?.start_date || plain(v);
        else props[name] = plain(v);
      }
      const title = props.Name || props.title || plain(b.properties?.title);
      if (!title) return null;
      return { id: b.id, title, url: pageUrl(b.id, title), props };
    })
    .filter(Boolean);
}

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS"
        }
      });
    }

    const chunk = await notionPost("loadCachedPageChunkV2", {
      page: { id: ROOT_PAGE_ID },
      limit: 100,
      cursor: { stack: [] },
      verticalColumns: false
    });
    const blocks = chunk.recordMap?.block || {};
    const root = unwrap(blocks[ROOT_PAGE_ID]);
    const spaceId = root?.space_id || "abf4a724-99b9-4b05-aae7-decd9126e5ba";

    const cvMap = new Map();
    for (const rec of Object.values(blocks)) {
      const b = unwrap(rec);
      if (b?.type === "collection_view" && b.collection_id && b.view_ids?.length) {
        cvMap.set(b.id, { collectionId: b.collection_id, viewId: b.view_ids[0] });
      }
    }

    let email = "lutvi.abd88@gmail.com";
    for (const rec of Object.values(blocks)) {
      const b = unwrap(rec);
      for (const l of links(b?.properties?.title)) {
        if (l.url.startsWith("mailto:")) email = l.url.replace(/^mailto:/i, "").trim();
      }
    }

    const projects = [];
    const seen = new Set();
    for (const col of COLLECTIONS) {
      const info = cvMap.get(col.blockId);
      if (!info) continue;
      const rows = await queryRows(info.collectionId, info.viewId, spaceId);
      for (const r of rows) {
        if (seen.has(r.id)) continue;
        seen.add(r.id);
        projects.push({
          id: r.id,
          category: col.key,
          categoryLabel: col.label,
          domain: r.props.Domain || (Array.isArray(r.props.Tags) ? r.props.Tags.join(" · ") : col.label),
          metric: r.props.Date || col.label,
          title: r.title,
          description: `Live synced ${col.label} project from Notion.`,
          tools: Array.isArray(r.props.Tags) && r.props.Tags.length ? r.props.Tags : [col.label],
          url: r.url,
          extraLinks: []
        });
      }
    }

    const skills = { core: [], tools: [] };
    const sInfo = cvMap.get(SKILLS_BLOCK_ID);
    if (sInfo) {
      const rows = await queryRows(sInfo.collectionId, sInfo.viewId, spaceId);
      for (const r of rows) {
        const tag = (r.props.Tag || "").trim();
        if (/^skill/i.test(tag)) skills.core.push({ id: r.id, name: r.title, url: r.url });
        else if (/^tool/i.test(tag)) skills.tools.push({ id: r.id, name: r.title, url: r.url });
      }
    }

    const certifications = [];
    const cInfo = cvMap.get(CERTS_BLOCK_ID);
    if (cInfo) {
      const rows = await queryRows(cInfo.collectionId, cInfo.viewId, spaceId);
      for (const r of rows) {
        certifications.push({ id: r.id, title: r.title, issued: r.props.Issued || "", url: r.url });
      }
    }

    const payload = {
      meta: {
        sourceUrl: `${NOTION_SITE}/Portfolio-in-Data-Analytics-${ROOT_PAGE_ID.replace(/-/g, "")}`,
        lastSyncedAt: new Date().toISOString(),
        mode: "realtime-worker"
      },
      profile: { email },
      projects,
      skills,
      certifications
    };

    return new Response(JSON.stringify(payload), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300"
      }
    });
  }
};
