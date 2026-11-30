from pathlib import Path
import json
base = Path(__file__).resolve().parent
ui = (base / "ui.html").read_text(encoding="utf-8")
core = (base / "Core.gs").read_text(encoding="utf-8")
server = (base / "Code.gs").read_text(encoding="utf-8")
assert ui.count("/*__CORE__*/") == 1 and ui.count("/*__SEED__*/") == 1
index = ui.replace("/*__CORE__*/", core.rstrip()).replace("/*__SEED__*/", "const SEED = [];")
(base / "Index.html").write_text(index, encoding="utf-8")
installer = "// OHAT Review Workspace v1.0.8 — owner-only installation. Paste this entire file into Code.gs; do not add separate files.\nconst SEED=[];\n" + core + "\n" + server.replace("HtmlService.createHtmlOutputFromFile('Index')", "HtmlService.createHtmlOutput(" + json.dumps(index, ensure_ascii=False) + ")")
(base / "INSTALL.gs").write_text(installer, encoding="utf-8")
# docs/index.html is the standalone real-study build with local reviewer profiles.
# Preserve it when rebuilding the optional shared backend. Do not publish private study data to an unrestricted host.
