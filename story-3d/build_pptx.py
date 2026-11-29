"""把 story-3d/deck 的 10 幕做成与 HTML 版对齐的 PPTX。

每页 = 全屏 3D 截图（无 HUD）+ 可编辑文字层。
原 年终总结.pptx 保持不变，输出到 年终总结-3D版.pptx。
"""
import re
import sys
from pathlib import Path

try:
    from pptx import Presentation
    from pptx.util import Inches, Pt, Emu
    from pptx.dml.color import RGBColor
    from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
except ImportError:
    print("MISSING_PPTX")
    sys.exit(2)

ROOT = Path(__file__).resolve().parent.parent
SHOTS = Path("C:/Users/jiawei.feng01/AppData/Local/Temp/last_boring/hi")
OUT = ROOT / "年终总结-3D版.pptx"

W, H = 13.3333, 7.5

SLIDES = [
    {"idx": "01", "center": True, "img": "slide01.jpg",
     "title": "2026 年终总结",
     "sub": "嘉伟的年度故事 · 忙碌、充实，也发现了不少新方向"},
    {"idx": "02", "center": False, "img": "slide02.jpg",
     "title": "工作总结",
     "sub": "全年交付 [XX] 个项目 · 目标达成率 [XX]% · 关键指标 [XX]\n"
            "核心集中在三块：项目 A 全程主导，项目 B 解决历史遗留，项目 C 为明年打底"},
    {"idx": "03", "center": False, "img": "slide03.jpg",
     "title": "工作亮点",
     "sub": "一句「有阴影，帮我改一下」，AI 直接把工程里的图片改好了\n"
            "需求会 → 传达 CDIC → 制作 → 返稿，整条链路被一句话替代"},
    {"idx": "04", "center": False, "img": "slide04.jpg",
     "title": "工作不足",
     "sub": "四条：[不足一] 能力问题 · [不足二] 流程问题 · [不足三] 认知问题 · [不足四] 待补\n"
            "能改的马上改，需要时间的列入明年计划"},
    {"idx": "05", "center": False, "img": "slide05.jpg",
     "title": "成长收获",
     "sub": "五个新技能点，但更重要的是一次认知转变：\n"
            "以前觉得 [旧认知]，现在意识到 [新认知] —— 这个转变直接改了后面的工作方式"},
    {"idx": "06", "center": False, "img": "slide06.jpg",
     "title": "成长之路",
     "sub": "四个季度，四个关键词，串起来是一条往上走的曲线\n"
            "Q1 [里程碑] · Q2 [里程碑] · Q3 转折 · Q4 收尾"},
    {"idx": "07", "center": False, "img": "slide07.jpg",
     "title": "经验反思",
     "sub": "踩的坑：CDR、CTR 文档的版本号、DS 号、评审人全靠手填 —— 格式靠人盯，人盯就会漏\n"
            "解法：网页表单填字段，一键生成格式锁死的 Word"},
    {"idx": "08", "center": False, "img": "slide08.jpg",
     "title": "未来规划 · 专属算力",
     "sub": "机房约 1000 张卡，所有部门共用同一批实例 —— 晚上挂任务，第二天早上看结果\n"
            "按部门分区：卡还在同一机房，但模型实例分开，记忆也就分开了"},
    {"idx": "09", "center": False, "img": "slide09.jpg",
     "title": "终极展望 · 层级模型",
     "sub": "五个部门各有专属模型，蒸馏本部门知识；上面一个 CEO 统筹模型，整合各部门输出\n"
            "改版经验和踩坑教训，不该只存在某个人的脑子里"},
    {"idx": "10", "center": True, "img": "slide10.jpg",
     "title": "感谢聆听",
     "sub": "嘉伟 · 2026"},
]

INK = RGBColor(0xF4, 0xF2, 0xEC)
MUTED = RGBColor(0xA3, 0xA0, 0x99)
TEAL = RGBColor(0x1D, 0x9E, 0x75)


def add_text(slide, s):
    tb = slide.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(9.6), Inches(3.2))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = 0
    tf.margin_right = 0
    tf.margin_top = 0
    tf.margin_bottom = 0

    if s["center"]:
        tb.left = Emu(0)
        tb.width = Inches(W)
        tb.top = Inches(2.55)
        tb.height = Inches(2.4)
        tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    # 序号
    if not s["center"]:
        p0 = tf.paragraphs[0]
        r0 = p0.add_run()
        r0.text = s["idx"]
        r0.font.size = Pt(9)
        r0.font.color.rgb = TEAL
        r0.font.name = "Consolas"
        p0.space_after = Pt(10)
        p1 = tf.add_paragraph()
    else:
        p1 = tf.paragraphs[0]

    # 标题
    r1 = p1.add_run()
    r1.text = s["title"]
    r1.font.size = Pt(30) if not s["center"] else Pt(46)
    r1.font.bold = False
    r1.font.color.rgb = INK
    r1.font.name = "微软雅黑"
    p1.space_after = Pt(10)
    if s["center"]:
        p1.alignment = PP_ALIGN.CENTER

    # 正文
    for line in s["sub"].split("\n"):
        p2 = tf.add_paragraph()
        r2 = p2.add_run()
        r2.text = line
        r2.font.size = Pt(11) if not s["center"] else Pt(13)
        r2.font.color.rgb = MUTED if not s["center"] else INK
        r2.font.name = "微软雅黑"
        p2.space_after = Pt(3)
        if s["center"]:
            p2.alignment = PP_ALIGN.CENTER


def main():
    prs = Presentation()
    prs.slide_width = Inches(W)
    prs.slide_height = Inches(H)
    blank = prs.slide_layouts[6]

    for s in SLIDES:
        slide = prs.slides.add_slide(blank)
        img = SHOTS / s["img"]
        if not img.exists():
            print("缺图：%s" % img)
            sys.exit(1)
        slide.shapes.add_picture(str(img), 0, 0, width=Inches(W), height=Inches(H))
        add_text(slide, s)

    prs.save(str(OUT))
    print("已生成 %s（%d 页，%.2f MB）" % (OUT.name, len(SLIDES), OUT.stat().st_size / 1048576))


if __name__ == "__main__":
    main()
