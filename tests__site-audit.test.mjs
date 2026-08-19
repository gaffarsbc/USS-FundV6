import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("audit", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

const env = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};

const context = {
  waitUntil() {},
  passThroughOnException() {},
};

async function render(path) {
  const response = await worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    env,
    context,
  );
  return { response, html: await response.text() };
}

test("all public routes render successfully", async () => {
  const routes = [
    "/",
    "/about",
    "/our-work",
    "/our-work/pathways-to-home",
    "/our-work/bridge-to-stability",
    "/campus",
    "/impact",
    "/ways-to-give",
    "/donate",
    "/major-gifts",
    "/partner",
    "/stories",
    "/contact",
    "/privacy",
    "/terms",
  ];

  for (const route of routes) {
    const { response, html } = await render(route);
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i, route);
    assert.match(html, /United Social Services Inc\. \(USS\)/, route);
  }
});

test("client-approved campaign, mission, vision, values and motto are present", async () => {
  const home = await render("/");
  assert.match(home.html, /\$4,000,000/);
  assert.match(home.html, /Campaign launching/);
  assert.doesNotMatch(home.html, /\$0\.0M/);

  const about = await render("/about");
  assert.match(about.html, /Our Mission/);
  assert.match(about.html, /Our Vision/);
  assert.match(about.html, /provides housing, essential services, and direct support/);
  assert.match(about.html, /every person has access to safe housing, vital community resources/);
  assert.match(about.html, /Accountability/);
  assert.match(about.html, /Community Empowerment/);
  assert.match(about.html, /Mr\. Lee C\. Wallace/);

  const work = await render("/our-work");
  assert.match(work.html, /Immediate protection and compassionate care/);
  assert.match(work.html, /Essential services and personalized guidance/);
  assert.match(work.html, /Long-term housing, independence, and opportunity/);
});

test("approved giving, registry, social and inquiry destinations are rendered", async () => {
  const giving = await render("/ways-to-give");
  assert.match(giving.html, /donate-to-change-lives-21399/);
  assert.match(giving.html, /walmart\.com\/registry/);
  assert.match(giving.html, /amazon\.com\/hz\/wishlist/);
  assert.match(giving.html, /paypal\.com\/donate/);
  assert.match(giving.html, /cash\.app\/\$USS2018/);
  assert.match(giving.html, /account\.venmo\.com\/u\/USS2018/);
  assert.doesNotMatch(giving.html, /94a3472e-79ab-4ac6-b280-8d71081cf2f4/);

  const contact = await render("/contact");
  assert.match(contact.html, /lwallace@usstx\.org/);
  assert.match(contact.html, /\(210\) 245-8780/);
  assert.match(contact.html, /3918 Clark Ave/);

  const home = await render("/");
  assert.match(home.html, /facebook\.com\/unitedsocialservicesinc/);
  assert.match(home.html, /instagram\.com\/uss_tx/);
  assert.match(home.html, /linkedin\.com\/company\/united-social-services-inc-uss/);
});

test("motion and carousel controls stay enabled regardless of system preference", async () => {
  const source = await readFile(new URL("../app/site.tsx", import.meta.url), "utf8");
  const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.doesNotMatch(source, /prefers-reduced-motion|matchMedia/);
  assert.doesNotMatch(styles, /prefers-reduced-motion/);
  assert.match(source, /Show previous image/);
  assert.match(source, /Show next image/);
  assert.match(styles, /carousel-progress/);
  assert.match(styles, /media-reveal/);
  assert.match(styles, /\.hero \.hero-media,\.hero \.hero-media \.rotating-stage\{position:absolute;inset:0;width:100%;height:100%\}/);
  assert.match(styles, /\.feature-card:hover:after/);
  assert.match(styles, /\.framework-grid div:hover/);
});
