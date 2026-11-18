#!/usr/bin/env python3
"""把 images/ui/*.png 内联成 ui_assets_embed.js（data URL）。

为什么要内联：
    跨域图片一旦被 drawImage 到 2D canvas，该 canvas 就被标记为 tainted，
    之后 getImageData() / WebGL 的 texImage2D() 都会被安全策略拒绝。
    三维屏幕的纹理正是从这块 canvas 取的，于是表现为
    「画布内容已经变了，但三维屏幕永远停在旧画面」。

用法：
    python build_assets.py
"""
import base64
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent
ASSETS = ROOT / "images" / "ui"
OUT = ROOT / "ui_assets_embed.js"

def main():
    parts = []
    for f in sorted(ASSETS.glob("*.png")):
        b64 = base64.b64encode(f.read_bytes()).decode()
        parts.append('"%s":"data:image/png;base64,%s"' % (f.stem, b64))
    text = (
        "// 自动生成，请勿手改。重新生成：python build_assets.py\n"
        "// 内联为 data URL，避免跨域图片污染 canvas 导致纹理无法读取\n"
        "window.UI_ASSETS={" + ",\n".join(parts) + "};\n"
    )
    OUT.write_text(text, encoding="utf-8")
    print("生成 %s：%d 张图，%d 字节" % (OUT.name, len(parts), len(text.encode())))

if __name__ == "__main__":
    main()
