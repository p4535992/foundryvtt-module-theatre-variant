import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { runtimeTargets } from "../utils/runtime-targets.mjs";

test("static resources exclude documentation, tests, and existing pack databases", (t) => {
    const src = mkdtempSync(path.join(tmpdir(), "theatre-src-"));
    t.after(() => rmSync(src, { recursive: true, force: true }));
    for (const file of [
        "module.json",
        "lang/en.json",
        "assets/portrait.webp",
        "assets/wiki/demo.gif",
        "assets/tests/demo.json",
        "wiki/guide.md",
        "tests/demo.js",
        "packs/macros/CURRENT",
        "packs/_source/macros/macro.json",
    ]) {
        const target = path.join(src, file);
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, "");
    }

    assert.deepEqual(runtimeTargets(src), [
        { src: "module.json", dest: "." },
        { src: "assets/portrait.webp", dest: "assets" },
        { src: "lang/en.json", dest: "lang" },
    ]);
});
