import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const ignored = new Set(["wiki", "tests", "__tests__", "_source", "node_modules", "packs-src"]);

/** Only runtime resources from src. Vite bundles module.js and the Foundry CLI builds packs separately. */
export function runtimeTargets(sourceRoot) {
    const targets = [{ src: "module.json", dest: "." }];
    for (const dir of ["assets", "images", "icons", "templates", "lang", "languages", "styles", "scripts/libs"]) {
        if (existsSync(path.join(sourceRoot, dir))) visit(dir);
    }
    return targets;

    function visit(dir) {
        const entries = readdirSync(path.join(sourceRoot, dir), { withFileTypes: true });
        for (const entry of entries) {
            if (entry.name.startsWith(".") || ignored.has(entry.name)) continue;
            const relative = path.posix.join(dir, entry.name);
            if (entry.isDirectory()) visit(relative);
            else if (entry.isFile()) {
                if (/\.(?:map|zip|md|bak|s[ac]ss|less|(?:spec|test)\.[cm]?js)$/i.test(entry.name)) continue;
                targets.push({ src: relative, dest: dir });
            }
        }
    }
}
