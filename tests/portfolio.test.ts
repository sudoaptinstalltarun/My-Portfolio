import { strict as assert } from "node:assert";
import { test } from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { engineeringProjects as projects, matchesSearch, projectPath } from "../client/src/data/projects";
import { caseStudies } from "../client/src/data/caseStudies";
import { storage } from "../server/storage";
import { api } from "../shared/routes";

test("the API and project cards share a complete catalogue", async () => {
  const result = api.projects.list.responses[200].parse(await storage.getProjects());
  assert.equal(result.length, 12);
  assert.equal(new Set(result.map((p) => p.link)).size, projects.length);
  assert.deepEqual(
    result.map((p) => p.link),
    projects.map(projectPath),
  );
  assert.deepEqual(
    result.map((p) => p.title),
    projects.map((p) => p.title),
  );
  for (const p of projects) {
    assert.match(p.id, /^[a-z0-9-]+$/);
    if (p.repository) assert.match(p.repository, /^https:\/\/github\.com\/sudoaptinstalltarun\/[\w.-]+$/);
    const assets = [...(p.figures ?? []).map((f) => f.src), ...(p.resources ?? []).map((r) => r.link)];
    for (const asset of assets.filter((s) => s.startsWith("/"))) {
      assert.ok(existsSync("client/public" + asset), asset);
    }
  }
});

test("search accepts common acronyms, spaces and technical terms", () => {
  const search = (term: string) => projects.filter((p) => matchesSearch(p, term)).map((p) => p.id);
  assert.deepEqual(search("AMR"), ["autonomous-mobile-robot"]);
  assert.deepEqual(search(" agri drone "), ["agridrone-audit"]);
  assert.deepEqual(search("ROS2"), search("ros 2"));
  assert.ok(search("PID").includes("aerothon-2026"));
  assert.equal(search("   ").length, projects.length);
  assert.equal(search("unknownzzz").length, 0);
});

test("the documented model comparison uses the published evaluation", () => {
  const study = caseStudies.find((s) => s.id === "deepspace-anomaly");
  assert.deepEqual(
    study?.performanceMetrics?.map((row) => [row.modelName, row.aucRoc, row.far]),
    [
      ["Isolation Forest", 0.976, "2.4%"],
      ["PCA reconstruction", 0.703, "3.0%"],
      ["One-Class SVM", 0.766, "5.9%"],
      ["Z-score baseline", 0.975, "8.0%"],
    ],
  );
});

test("contact validation rejects blank messages and missing senders", () => {
  const data = { name: "Example", email: "sample@example.org", message: "Test message" };
  assert.ok(api.contact.create.input.safeParse(data).success);
  for (const field of ["name", "email", "message"]) {
    assert.ok(!api.contact.create.input.safeParse({ ...data, [field]: "   " }).success);
  }
});

test(
  "each built project has its own share metadata and page",
  { skip: !existsSync("dist/public/index.html") },
  () => {
    for (const p of projects) {
      const html = readFileSync("dist/public" + projectPath(p) + ".html", "utf8");
      assert.ok(html.includes('property="og:title" content="' + p.title));
      assert.ok(html.includes('rel="canonical"') && html.includes(projectPath(p) + '"'));
      assert.ok(html.includes("portfolio-preview.jpg"));
    }
    assert.ok(existsSync("dist/public/404.html"));
    assert.ok(existsSync("dist/public/portfolio-preview.jpg"));
  },
);
