from pathlib import Path
base = Path(__file__).resolve().parent
ui = (base / "ui.html").read_text(encoding="utf-8")
core = (base / "Core.gs").read_text(encoding="utf-8")
# The deployed HTML must never contain the private study list.
seed = "const SEED = [];"
assert ui.count("/*__CORE__*/") == 1 and ui.count("/*__SEED__*/") == 1
(base / "Index.html").write_text(ui.replace("/*__CORE__*/", core.rstrip()).replace("/*__SEED__*/", seed), encoding="utf-8")
