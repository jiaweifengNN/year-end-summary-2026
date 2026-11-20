#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 device-3d 的多个页面各自打包成单文件 HTML（双击即可打开）。

为什么要这个：
    viewer_render.html / viewer_explode.html 都用了 ES module + importmap 加载
    ./vendor/three.module.js。浏览器对 file:// 协议下的模块加载做了 CORS 限制
    （origin 为 null），直接双击打开会报：
        Access to script at 'file:///.../three.module.js' from origin 'null'
        has been blocked by CORS policy
    结果是 THREE 为 undefined、整个渲染逻辑不启动、画面全黑。

    单文件版把 three / addon / 业务代码（以及用到的图标内联包）全部塞进同一个
    HTML，页面里没有任何跨文件请求，file:// 下可以正常跑。

用法：
    python build_standalone.py                 # 打包全部页面
    python build_standalone.py explode         # 只打包 explosion 版
    python build_standalone.py render          # 只打包 viewer_render 版
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
THREE = ROOT / "vendor" / "three.module.js"
ADDONS = [
    ("RoundedBoxGeometry", ROOT / "vendor" / "RoundedBoxGeometry.js"),
    ("RoomEnvironment", ROOT / "vendor" / "RoomEnvironment.js"),
]
EMBED = ROOT / "ui_assets_embed.js"

# key: (源文件, 产物, 是否需要图标内联包, 原标题, 新标题)
PAGES = {
    "render": {
        "src": "viewer_render.html",
        "out": "viewer_render.standalone.html",
        "embed": True,
        "title_from": "光源主机 · 3D 渲染模型",
        "title_to": "光源主机 · 3D 渲染模型（单文件版）",
    },
    "explode": {
        "src": "viewer_explode.html",
        "out": "viewer_explode.standalone.html",
        "embed": False,
        "title_from": "光源主机 · 爆炸态解构",
        "title_to": "光源主机 · 爆炸态解构（单文件版）",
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
    src = THREE.read_text(encoding="utf-8")
    m = re.search(r"export\s*\{([^}]*)\}\s*;?\s*$", src)
    if not m:
        raise SystemExit("three.module.js 里找不到结尾的 export 语句")
    body = src[: m.start()] + export_list_to_object(m.group(1))
    return "const THREE=(function(){\n%s\n})();" % body


def wrap_addon(name, path):
    """addon 里 import {...} from 'three' 改成从参数取；export {X} 改成 return {X}"""
    src = path.read_text(encoding="utf-8")
    m = re.search(r"import\s*\{([^}]*)\}\s*from\s*['\"]three['\"]\s*;", src)
    if m:
        names = ",".join(x.strip() for x in m.group(1).split(",") if x.strip())
        src = src[: m.start()] + "const{%s}=THREE;" % names + src[m.end():]
    else:
        src = "const{}={};\n" + src
    m = re.search(r"export\s*\{([^}]*)\}\s*;?\s*$", src)
    if not m:
        raise SystemExit("%s 里找不到 export 语句" % path.name)
    src = src[: m.start()] + "return{%s};" % m.group(1).strip() + src[m.end():]
    return "const{%s}=(function(THREE){\n%s\n})(THREE);" % (name, src)


def build(key, cfg, three_src, addon_src):
    src_path = ROOT / cfg["src"]
    out_path = ROOT / cfg["out"]
    if not src_path.exists():
        print("跳过 %s（源文件不存在）" % cfg["src"])
        return

    html = src_path.read_text(encoding="utf-8")

    # 1) 取出 module 脚本正文
    m = re.search(r'<script type="module">(.*?)</script>', html, re.S)
    if not m:
        raise SystemExit("%s 里找不到 <script type=\"module\"> 块" % cfg["src"])
    app = m.group(1)
    app_orig_len = len(app)

    # 2) 去掉 import，改成前面的打包结果
    app = re.sub(r"import\s+\*\s+as\s+THREE\s+from\s+['\"]three['\"]\s*;", "", app)
    app = re.sub(r"import\s*\{[^}]*\}\s*from\s*['\"]three/addons/[^'\"]+['\"]\s*;", "", app)
    app = three_src + "\n" + addon_src + "\n" + app

    # 3) 图标内联包（只有用到图标的页面才需要）
    embed_len = 0
    tgt_embed = '<script src="./ui_assets_embed.js"></script>'
    if cfg["embed"]:
        if tgt_embed not in html:
            raise SystemExit("%s 里找不到 ui_assets_embed.js 的 script 标签" % cfg["src"])
        embed = EMBED.read_text(encoding="utf-8")
        embed_len = len(embed)
        html = html.replace(tgt_embed, "<script>\n%s\n</script>" % embed)

    # 4) 删掉 importmap（单文件里已无模块请求）
    html = re.sub(r'<script type="importmap">.*?</script>\s*', "", html, flags=re.S)

    # 5) 剔除 file:// 警告脚本：单文件版本身就用 file:// 打开，会误弹
    html = re.sub(r'<script src="\./file-warning\.js"></script>\s*', "", html)

    # 6) 换掉 module 脚本正文
    html = html.replace(m.group(1), app)
    html = html.replace(cfg["title_from"], cfg["title_to"])

    out_path.write_text(html, encoding="utf-8")
    print(
        "生成 %s\n  业务代码 %d → %d 字符；three %d；addon %d；图标包 %d；总大小 %.2f MB"
        % (
            out_path.name,
            app_orig_len,
            len(app),
            len(three_src),
            len(addon_src),
            embed_len,
            len(html.encode()) / 1048576,
        )
    )


def main():
    which = sys.argv[1] if len(sys.argv) > 1 else "all"
    if which != "all" and which not in PAGES:
        raise SystemExit("未知页面 %r，可选：all / %s" % (which, " / ".join(PAGES)))

    three_src = wrap_three()
    addon_src = "\n".join(wrap_addon(n, p) for n, p in ADDONS)

    keys = list(PAGES) if which == "all" else [which]
    for k in keys:
        build(k, PAGES[k], three_src, addon_src)


if __name__ == "__main__":
    main()
