import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the AI adventure shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>AI奇境学习地图<\/title>/i);
  assert.match(html, /正在唤醒你的学习伙伴/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("keeps the learning data and local persistence in the app", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /const DEFAULT_WORLDS/);
  assert.match(page, /indexedDB\.open\("ai-adventure-notes"/);
  assert.match(page, /写下本月学习心得/);
  assert.match(page, /www\.bilibili\.com\/video/);
  assert.match(page, /Data Analytics & Visualization Using Python/);
  assert.match(page, /LangChain for LLM Application Development/);
  assert.match(page, /Columbia Applied Machine Learning/);
  assert.match(page, /withLatestIslandGuide/);
  assert.match(layout, /title:\s*"AI奇境学习地图"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});
