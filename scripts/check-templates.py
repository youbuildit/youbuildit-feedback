"""Every issue template has the header GitHub needs, and every template link in the README opens one."""
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
templates = {p.name: p.read_text() for p in (root / ".github/ISSUE_TEMPLATE").glob("*.md")}
problems = [] if templates else ["no issue templates found"]
for name, text in sorted(templates.items()):
    header = re.match(r"---\n(.*?)\n---\n", text, re.S)
    for field in ("name", "about"):
        if not header or not re.search(rf"^{field}: \S", header[1], re.M):
            problems.append(f"{name}: its header has no {field}")
for link in re.findall(r"[?&]template=([^)&\s]+)", (root / "README.md").read_text()):
    if link not in templates:
        problems.append(f"README.md links to a template that does not exist: {link}")
print("\n".join(problems) or f"{len(templates)} templates are complete and every link opens one")
sys.exit(bool(problems))
