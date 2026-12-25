const fs = require("fs");
const path = require("path");
const { CATS, stories } = require("./content.js");

let bad = 0;
const fail = (m) => { bad++; console.log("FAIL " + m); };
const slugs = stories.map((s) => s.slug);

for (const s of stories) {
  const where = s.slug || "(无 slug)";
  if (!/^[\a-z0-9-]+$/.test(s.slug || "")) fail(`${where}: 非法 slug`);
  if (!CATS[s.cat]) fail(`${where}: 未知分类 ${s.cat}`);
  for (const k of ["title", "brief", "body"]) if (!s[k] || !String(s[k]).trim()) fail(`${where}: 缺少 ${k}`);
  if (!Array.isArray(s.tags) || !s.tags.length) fail(`${where}: 缺少 tags`);
  if (slugs.indexOf(s.slug) !== slugs.lastIndexOf(s.slug)) fail(`${where}: slug 重复`);

  const html = s.body.replace(/<script[\s\S]*?<\/script>/g, "");
  const stack = [];
  for (const m of html.matchAll(/<(\/?)([a-z0-9]+)[^>]*?>/g)) {
    if (["br", "hr", "img", "input"].includes(m[2])) continue;
    if (m[1]) { if (stack.pop() !== m[2]) fail(`${where}: 标签不配对 ${m[2]}`); }
    else stack.push(m[2]);
  }
  if (stack.length) fail(`${where}: 未闭合 ${stack.join(",")}`);
  if (/<\/(bf|hbf|h[0-9]f)>/.test(html)) fail(`${where}: 错误的闭合标签`);
}

for (const f of ["index.html", ...fs.readdirSync("stories").map((x) => "stories/" + x)]) {
  const html = fs.readFileSync(f, "utf8");
  for (const m of html.matchAll(/href="([^"#:]+)"/g)) {
    if (!fs.existsSync(path.normalize(path.join(path.dirname(f), m[1])))) fail(`${f}: 链接失效 ${m[1]}`);
  }
}

const counts = stories.reduce((m, s) => ((m[s.cat] = (m[s.cat] || 0) + 1), m), {});
console.log(`故事总数 ${stories.length}：` + Object.entries(CATS).map(([k, v]) => `${v} ${counts[k] || 0}`).join("，"));
console.log(bad ? `共 ${bad} 处问题` : "结构检查通过");

if (process.argv.includes("--latin")) {
  const words = new Set();
  for (const s of stories) {
    const text = s.body.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
    for (const m of text.matchAll(/[A-Za-z]{3,}/g)) words.add(m[0]);
  }
  console.log("正文中的英文单词：" + [...words].sort().join(" "));
}
