const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const ctx = vm.createContext({ window: {}, console, Math });
for (const f of ["curriculum.js", "library.js", "simulators.js", "app.js"]) {
  const code = fs.readFileSync(path.join(root, "assets", f), "utf8");
  const script = new vm.Script(code, { filename: f });
  if (f !== "app.js") script.runInContext(ctx);
}
const { labs, curriculum, themes, library } = ctx.window.MG;
assert.equal(labs.length, 76);
assert.equal(curriculum.length, 12);
assert.equal(themes.length, 8);
assert.equal(new Set(labs.map(l => l.id)).size, labs.length);
let cases = 0;
for (const l of labs) {
  for (const p of [l.x, l.z]) {
    assert.ok(p.min <= p.value && p.value <= p.max, "Default out of bounds: lab " + l.id);
    assert.ok(p.step > 0, "Invalid parameter step: lab " + l.id);
  }
  for (const x of [l.x.min, l.x.value, l.x.max])
    for (const z of [l.z.min, l.z.value, l.z.max]) {
      assert.ok(Number.isFinite(l.formula(x, z)), "Non-finite model: lab " + l.id + " x=" + x + " z=" + z);
      cases++;
    }
}
const ids = new Set(labs.map(l => l.id));
const refs = [...library.events.map(r => r[5]), ...library.protocols.map(r => r[2]), ...library.capstones.flatMap(r => r[2]), ...library.scales.flatMap(r => r[4])];
for (const id of refs) assert.ok(ids.has(id), "Unknown laboratory reference: " + id);
console.log("PASS: " + labs.length + " laboratories, " + cases + " numerical cases, " + refs.length + " curriculum references; all JavaScript parses.");
