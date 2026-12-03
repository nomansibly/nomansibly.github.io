const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const { simulate } = vm.runInNewContext(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1] + "\n({ simulate })");
for (const scenario of ["congested", "outage"]) {
  const baseline = simulate("baseline", scenario);
  const triage = simulate("triage", scenario);
  const fault = frame => frame.events.find(event => event.id === "fault");
  const baselineTime = fault(baseline.at(-1)).summaryAt;
  const triageTime = fault(triage.at(-1)).summaryAt;
  assert.equal(baselineTime, scenario === "congested" ? 19 : 21);
  assert.equal(triageTime, scenario === "congested" ? 3 : 9);
  for (const replay of [baseline, triage]) {
    assert.ok(replay.at(-1).events.every(event => event.evidenceAt >= event.summaryAt && event.evidenceAt !== null));
    if (scenario === "outage") assert.ok(replay[6].events.every(event => event.summaryAt === null));
  }
  assert.ok(fault(triage[triageTime]).evidenceAt === null);
  console.log(scenario, { baselineTime, triageTime, improvement: baselineTime - triageTime });
}
