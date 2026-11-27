"""把 story-3d 里的页面打包成零依赖单文件 HTML（file:// 双击即开）。

用法：python build_story.py            # 打包 gpu_story
      python build_story.py gpu_story   # 同上
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DEV = ROOT.parent / "device-3d"
THREE_PATH = DEV / "vendor" / "three.module.js"
ADDON_PATH = DEV / "vendor" / "RoomEnvironment.js"

PAGES = {
    "gpu_story": {
        "src": "gpu_story.html",
        "out": "gpu_story.standalone.html",
        "title_from": "专属算力 · 3D 叙事",
        "title_to": "专属算力 · 3D 叙事（单文件版）",
    },
    "deck": {
        "src": "deck.html",
        "out": "deck.standalone.html",
        "title_from": "2026 年终总结",
        "title_to": "2026 年终总结 · 3D 版",
    },
}


def export_list_to_object(entries):
    """'a as B' -> 'B:a'；'Z' -> 'Z:Z'"""
    out = []
    for item in entries.split(","):
        item = item.strip()
        if not item:
            continue
        if " as " in item:
            local, exported = [x.strip() for x in item.split(" as ", 1)]
            out.append("%s:%s" % (exported, local))
        else:
            out.append("%s:%s" % (item, item))
    return "return{%s};" % ",".join(out)


def wrap_three():
    src = THREE_PATH.read_text(encoding="utf-8")
    m = re.search(r"export\s*\{([^}]*)\}\s*;?\s*$", src)
    if not m:
        raise SystemExit("three.module.js 里找不到结尾的 export 语句")
    body = src[: m.start()] + export_list_to_object(m.group(1))
    return "const THREE=(function(){\n%s\n})();" % body


def wrap_addon(name, path):
    src = path.read_text(encoding="utf-8")
    m = re.search(r"import\s*\{([^}]*)\}\s*from\s*['\"]three['\"]\s*;", src)
    if m:
        names = ",".join(x.strip() for x in m.group(1).split(",") if x.strip())
        src = src[: m.start()] + "const{%s}=THREE;" % names + src[m.end():]
    m = re.search(r"export\s*\{([^}]*)\}\s*;?\s*$", src)
    if not m:
        raise SystemExit("%s 里找不到 export 语句" % path.name)
    src = src[: m.start()] + "return{%s};" % m.group(1).strip() + src[m.end():]
    return "const{%s}=(function(THREE){\n%s\n})(THREE);" % (name, src)


def build(cfg):
    src_path = ROOT / cfg["src"]
    out_path = ROOT / cfg["out"]
    if not src_path.exists():
        print("跳过 %s（源文件不存在）" % cfg["src"])
        return

    html = src_path.read_text(encoding="utf-8")
    m = re.search(r'<script type="module">(.*?)</script>', html, re.S)
    if not m:
        raise SystemExit('%s 里找不到 <script type="module"> 块' % cfg["src"])
    app = m.group(1)
    app_len = len(app)

    app = re.sub(r"import\s+\*\s+as\s+THREE\s+from\s*['\"]three['\"]\s*;", "", app)
    app = re.sub(r"import\s*\{[^}]*\}\s*from\s*['\"][^'\"]*RoomEnvironment\.js['\"]\s*;", "", app)

    three_src = wrap_three()
    addon_src = wrap_addon("RoomEnvironment", ADDON_PATH)
    app = three_src + "\n" + addon_src + "\n" + app

    html = re.sub(r'<script type="importmap">.*?</script>\s*', "", html, flags=re.S)
    html = html.replace(m.group(1), app)
    html = html.replace(cfg["title_from"], cfg["title_to"])

    out_path.write_text(html, encoding="utf-8")
    print(
        "生成 %s\n  业务代码 %d → %d 字符；three %d；addon %d；总大小 %.2f MB"
        % (out_path.name, app_len, len(app), len(three_src), len(addon_src),
           len(html.encode()) / 1048576)
    )


def main():
    which = sys.argv[1] if len(sys.argv) > 1 else "gpu_story"
    if which not in PAGES:
        raise SystemExit("未知页面 %r，可选：%s" % (which, " / ".join(PAGES)))
    build(PAGES[which])


if __name__ == "__main__":
    main()
