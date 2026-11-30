from pathlib import Path
import json
base = Path(__file__).resolve().parent
ui = (base / "ui.html").read_text(encoding="utf-8")
core = (base / "Core.gs").read_text(encoding="utf-8")
server = (base / "Code.gs").read_text(encoding="utf-8")
seed = "const SEED = [];"
assert ui.count("/*__CORE__*/") == 1 and ui.count("/*__SEED__*/") == 1
index = ui.replace("/*__CORE__*/", core.rstrip()).replace("/*__SEED__*/", seed)
(base / "Index.html").write_text(index, encoding="utf-8")
demo_seed = json.loads((base / "demo-studies.json").read_text(encoding="utf-8"))
demo = index.replace(seed, "const SEED = " + json.dumps(demo_seed, ensure_ascii=False) + ";").replace("ohat-workspace-v1", "ohat-public-demo-v106")
banner = "<aside style=\"background:#fff3cf;color:#634800;padding:12px 5%;border-bottom:1px solid #e1c577;line-height:1.5\"><strong>Public demonstration — fictional studies only.</strong> Ratings and application comments are saved in this browser, not sent to your research team. Use a test name and do not enter real research data. <a href=\"https://github.com/BIOMATICS-4/Risk-of-bias#shared-research-workspace\">Shared workspace information</a>.</aside>"
demo = demo.replace('</header><main id="app">', '</header>' + banner + '<main id="app">')
(base / "docs").mkdir(exist_ok=True)
(base / "docs/index.html").write_text(demo, encoding="utf-8")
(base / "docs/.nojekyll").touch()
installer = "// OHAT Review Workspace — single-file owner installation. Do not add separate files when using this installer.\nconst SEED=[];\n" + core + "\n" + server.replace("HtmlService.createHtmlOutputFromFile('Index')", "HtmlService.createHtmlOutput(" + json.dumps(index, ensure_ascii=False) + ")")
(base / "INSTALL.gs").write_text(installer, encoding="utf-8")
