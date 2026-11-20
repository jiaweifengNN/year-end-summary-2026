#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 viewer_render.html 打包成单文件 viewer_render.standalone.html（双击即可打开）。

为什么要这个：
    viewer_render.html 用了 ES module + importmap 加载 ./vendor/three.module.js。
    浏览器对 file:// 协议下的模块加载做了 CORS 限制（origin 为 null），
    直接双击打开会报：
        Access to script at 'file:///.../three.module.js' from origin 'null'
        has been blocked by CORS policy
    结果是 THREE 为 undefined、整个渲染逻辑不启动、画面全黑。

    单文件版把 three / 两个 addon / 图标内联包 / 业务代码全部塞进同一个 HTML，
    页面里没有任何跨文件请求，file:// 下可以正常跑。

用法：
    python build_standalone.py
"""
import base64
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "viewer_render.html"
OUT = ROOT / "viewer_render.standalone.html"
THREE = ROOT / "vendor" / "three.module.js"
ADDONS = [
    ("RoundedBoxGeometry", ROOT / "vendor" / "RoundedBoxGeometry.js"),
    ("RoomEnvironment", ROOT / "vendor" / "RoomEnvironment.js"),
]
EMBED = ROOT / "ui_assets_embed.js"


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


def main():
    html = SRC.read_text(encoding="utf-8")

    # 1) 取出 module 脚本正文
    m = re.search(r'<script type="module">(.*?)</script>', html, re.S)
    if not m:
        raise SystemExit("找不到 <script type=\"module\"> 块")
    app = m.group(1)
    app_orig_len = len(app)

    # 2) 去掉三条 import，改成前面的打包结果
    app = re.sub(r"import\s+\*\s+as\s+THREE\s+from\s+['\"]three['\"]\s*;", "", app)
    app = re.sub(r"import\s*\{[^}]*\}\s*from\s*['\"]three/addons/[^'\"]+['\"]\s*;", "", app)

    three_src = wrap_three()
    addon_src = "\n".join(wrap_addon(n, p) for n, p in ADDONS)
    app = three_src + "\n" + addon_src + "\n" + app

    # 3) 图标内联包改成经典 <script> 直接嵌入（module 里读不到，用 window.UI_ASSETS）
    embed = EMBED.read_text(encoding="utf-8")
    tgt = '<script src="./ui_assets_embed.js"></script>'
    if tgt not in html:
        raise SystemExit("找不到 ui_assets_embed.js 的 script 标签")
    html = html.replace(tgt, "<script>\n%s\n</script>" % embed)

    # 4) 删掉 importmap（单文件里已无模块请求）
    html = re.sub(r'<script type="importmap">.*?</script>\s*', "", html, flags=re.S)

    # 4.5) 剔除 file:// 警告脚本：单文件版本本身就用 file:// 打开，会误弹
    tgt = '<script src="./file-warning.js"></script>\n'
    if tgt not in html:
        raise SystemExit("找不到 file-warning.js 的 script 标签")
    html = html.replace(tgt, "")

    # 5) 换掉 module 脚本正文
    html = html.replace(m.group(1), app)
    html = html.replace(
        "<title>光源主机 · 3D 渲染模型</title>",
        "<title>光源主机 · 3D 渲染模型（单文件版）</title>",
    )

    OUT.write_text(html, encoding="utf-8")
    print(
        "生成 %s\n  业务代码 %d → %d 字符；three %d；addon %d；图标包 %d；总大小 %.2f MB"
        % (
            OUT.name,
            app_orig_len,
            len(app),
            len(three_src),
            len(addon_src),
            len(embed),
            len(html.encode()) / 1048576,
        )
    )


if __name__ == "__main__":
    main()
