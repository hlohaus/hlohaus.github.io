import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
test("providers page + redirect, old docs removed",()=>{
 const html=fs.readFileSync("providers/index.html","utf8");
 assert.match(html,/Available Providers/); assert.match(html,/providers\.json/);
 assert.equal(fs.existsSync("docs/providers"),false);
 const v=JSON.parse(fs.readFileSync("vercel.json","utf8"));
 assert.ok(v.redirects.some(r=>r.source==="/docs/providers/:path*"&&r.destination==="/providers/"));
 assert.match(fs.readFileSync("index.html","utf8"),/\/providers\//);
 assert.doesNotMatch(html,/innerHTML/);
});
