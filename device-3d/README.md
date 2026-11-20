# 设备 3D 爆炸图项目

目标：把真实内窥镜平台从多视角照片生成 3D 模型，最终做成可旋转、可拆分装机的爆炸查看器。
查看器主体见 `viewer.html`（黄金基准备份 `viewer.golden.html`，tag `viewer-golden-20261116`）。

## 设备结构分解（嘉伟 2026-11-16 确认）

整台内窥镜平台从上到下：

| 层 | 部件 | 状态 |
|---|---|---|
| 顶层 | 显示屏 | 最终装配时再做 |
| 中层上 | 图像主机 | 待生成 |
| 中层下 | 光源主机 | ✅ 已生成（2026-11-16） |
| 底层 | 带轮推车底座 | 整机装配时的定位基准 |

### 光源主机 · 生成结果（2026-11-16）
- 输入：`images/photos/01_光源主机/` 8 张实拍（正面主图 + 顶/左前45/右后45/背/底/左/右 7 视角）
- 产物：`model_light_source.glb`（40MB，本地保留未入库）、`images/preview/preview_真实光源主机.png`
- 查看器：`viewer_light_source.html`（基于黄金版，默认俯视 55°，四向 360°）
- 设备型号：益心 uSurgVision LUM220 光源机
- 正面开机显示（嘉伟 2026-11-16 20:02 补发 `15669_正面开机显示.jpg`）：实物黑高光面板带**触摸显示屏**——「光源亮度 45%」+ 5%~100% 刻度条 + 电源键/导光束接口/光源开关/自动调光按键 + 联影 UNITED IMAGING logo + uSurgVision LUM220 型号。
- **修正此前误判**：早先以为 v1「蓝色小屏」是 AI 把标签贴纸脑补成屏幕，15669 开机照证实实物真有触摸大屏——v1 方向正确，v2 不仅面板变白、还丢了屏幕。

#### v1 / v2 背面优化实测（2026-11-16 19:56）
嘉伟补发更清晰的正背面照 `15668_背面清晰版.jpg`，替换原斜角背面 `15664` 重生成 v2（`model_light_source_v2.glb` 38MB，本地保留未入库）。相同相机中心渲染正/背面截图对比：

| 部位 | 实拍 | v1 | v2 | 结论 |
|---|---|---|---|---|
| 正面面板 | 黑色高光 | ✅ 黑色 | ❌ 变白色 | v2 退步 |
| 正面双圆接口 | 2 个 | ✅ | ✅ | 持平 |
| 正面触摸大屏 | 亮度45%+刻度条+按键 | ✅ 蓝色屏（方向对） | ❌ 无 | v2 退步 |
| 背面面板 | 深灰黑 | 纯黑墙 | 深灰 + 两处开槽 | v2 略进步 |
| 背面蜂窝格栅 | 大格栅 | ❌ 无 | ❌ 无 | 均未还原 |
| 背面 RS232/LAN/USB | 三接口 | ❌ 无 | ❌ 仅矩形槽轮廓 | 未还原 |
| 背面船型开关+电源座 | 有 | ❌ 无 | ⚠️ 仅小方块轮廓 | 未还原 |
| 顶面 4 凹槽/logo | 有 | ✅ | ✅ | 持平 |

- 验收截图：`images/validate/validation_v1_back.png`、`validation_v2_back.png`、`validation_v2_front.png`
- 结论：多视图 3D 重建只能保宏观形状（白色方盒 / 顶面凹槽 / 圆接口），**保不住面板级平面细节**（格栅孔阵、接口、丝印、开关）——那些属于纹理贴图范畴，不是几何。
- 决策：**保留 v1 为主模型**（正面是高频视角，黑面板更重要），v2 本地保留备选，`viewer_light_source.html` 仍指向 v1。
- 下一步方向：要真正"外观一一对应"，应走**实拍照片作纹理贴图**（正面贴 `15669` 开机态——含45%亮度UI/按键/logo最全、背面贴 `15668`、顶/底/侧贴对应实拍），而非靠 AI 脑补几何。开机态 UI 这类平面像素细节，AI 几何重建永远做不出来，只有贴图能 100% 还原。

#### 贴图版 demo（2026-11-16 20:05）—— 已做，外观 100% 实拍
- 文件：`viewer_tex.html`（纯前端 CSS 3D 照片立方体，零依赖，无需 40MB GLB，秒开）。
- 原理：六个面各贴一张实拍照（`15669`正/`15668`背/`15661`顶/`15665`底/`15666`+`15667`侧），JS Canvas 裁掉背景后铺面；内部加白色内胆填缝；`backface-visibility:hidden` 防穿透。
- 效果：正面 45% 亮度 UI、背面三接口+蜂窝格栅+电源座、顶面四凹槽+logo 全部**像素级还原**，真正"医生看到啥 3D 里就看到啥"。
- 交互复用黄金版：左键绕中心转 / 右键平移 / 滚轮缩放 / 四向 360°（CSS rotate 无极角夹取，比 model-viewer 更彻底）。playwright 实测方向全部符合心智模型。
- 局限：六面是斜拍照裁切，边缘有轻微透视残留/细缝，属照片立方固有限制；此 demo 用于验证"贴图可行"，整机装配仍待各件贴图后拼装。
- **嘉伟否决贴图版**："贴的太丑了，不是直接把图片贴上去，是要根据图片来渲染机器" → 改为程序化 3D 建模（见下）。

#### 渲染版 3D 模型（2026-11-16 20:30）—— 按实拍建模，真机质感 ✅
- 文件：`viewer_render.html`（Three.js 实时渲染，PBR 材质 + 环境反射 + 灯光 + 阴影）。零外部图片依赖，纯代码建模。
- 建模内容（对照 8 张实拍）：
  - 白色圆角机身（RoundedBoxGeometry）+ 金属漆面高光
  - 黑色高光前面板 + 电源键（发光环）+ 导光束金属接口 + 深色内孔
  - 触摸屏：Canvas 程序绘制开机 UI（45% 亮度 / 加减按钮 / 刻度条 / 光源开关 / 自动调光 / 联影 logo / LUM220 型号）
  - 顶面 4 凹槽 + 联影 U logo；侧面蜂窝散热孔（Canvas 纹理）
  - 背面：RS232/DB9 + LAN（金针）+ USB（蓝）+ 丝印 + 接地螺柱 + 黑底蜂窝格栅 + 船型开关 + IEC 电源座 + 220V 规格
  - 底部 4 脚垫；地面接影
- 交互：自写球坐标累积器（thetaUser/phiAccum 折叠），左键绕中心转 / 右键平移 / 滚轮缩放 / 四向 360°无夹取，playwright 实测方向全对。
- 依赖：`vendor/three.module.js` + `RoundedBoxGeometry.js` + `RoomEnvironment.js`（本地化，importmap 映射，离线可用）。
- 效果截图：`images/preview/preview_渲染版3D.png`（默认）/ `_正面.png` / `_背面.png` / `_顶面.png`。嘉伟认可为"根据图片渲染机器"的正确方向。

##### 正面/顶面细节精修（2026-11-17 09:24，嘉伟提供 3 张细节照）
- 新增实拍：`15675_正面左细节.jpg`、`15676_正面右细节.jpg`、`15677_顶面logo.jpg`。
- 按细节照修正：
  - **顶面 logo**：从错误的 "U" 改为联影真实标识（左侧上下两矩形块 + 右侧 D 形半圆）。
  - **电源键**：加白色电源符号 + 蓝色发光环；上方加手写标签贴纸（"双荧光03号"）。
  - **导光束插槽**：改为大黑色圆盘 + 中心金属螺纹孔（比电源键明显大）+ 旁侧心形/灯泡小图标。
  - **屏幕 UI**：顶栏改为「49h / 光源亮度 / 图像处理」三个带感叹号按钮；45% 用细体；刻度条 5%~100%；右侧光源开关/AUTO 自动调光。
  - **品牌丝印**：UNITED IMAGING 联影移到屏幕上方黑面板、uSurgVision LUM220 移到屏幕下方黑面板（此前误画进屏幕内）。
  - **三者排布**：电源键→导光束插槽→屏幕，从左到右，间距按实拍校准。
- 截图已更新覆盖 `images/preview/preview_渲染版3D*.png`。
- logo 二次校正（2026-11-17 09:35，嘉伟发 `15678_logo参考.png`）：之前画的"左两矩形+右D形"左右反了。更正为联影真实标识——**左侧一整条（顶部平、底部圆弧）+ 右侧上下两块（上矩形、下块底部圆弧）、中间竖缝**，灰色 logo 印在白色顶面。
- logo 三次校正（2026-11-17 09:40，嘉伟要求 1:1 还原）：放弃 Canvas 手绘几何，改为**直接从 `15678_logo参考.png` 提取像素形状**——深青底(16,72,91)→透明、白 logo→灰色(152,162,173)，按亮度平滑边缘；裁剪包围盒 [39,38,191,210]。形状与参考图完全一致（非近似几何）。
- 去除贴纸（2026-11-17 09:40，嘉伟要求）：删除正面「双荧光03号」手写标签贴纸，真机正面不再渲染它（那是现场贴的标签，非机器固有外观）。

### 多视图 API 踩坑备忘（重要，SKILL.md 文档有误）
1. `ViewType` 合法枚举只有 `[back, left, right, top, bottom, left_front, right_front]`——**没有 front / angled_front**，正面只能作主图走 `image_base64`。
2. 字段名是 `ViewImageBase64`（值=纯 base64），**不是**文档写的 `ViewImageUrl`（后者要公网 URL，data URI 会报"url地址不合法"）。
3. `Prompt` 与 `ImageBase64`/`ImageUrl` 互斥，纯图片多视图生成不要传 prompt。
4. 8 张图 base64 拼接超 Windows 命令行长度限制 → 用 import 模块调 `_build_3d_body` + `_call_api`，不走命令行。
5. 下载产物：COS URL 走**直连**（curl 不加代理），代理 64122 反而不通。

- `images/photos/00_整机参考/内窥镜平台_全貌展示图.png`：整机展示图，仅作最终装配的形态/比例/相对位置参考，**当前不渲染**。
- 医生围着设备转一圈看到的外观 = 3D 图里拖动旋转看到的外观，外观一一对应即可；内部结构（电路板/齿轮级）是黑盒，无需精细。
- 光源主机的导光束若单独存在，内部结构不用展示，知道外部是橡胶质感即可。

## 怎么打开（重要）

`viewer_render.html` 用 ES module + importmap 加载 `vendor/three.module.js`。
**浏览器禁止 `file://` 协议加载 ES module**（origin 为 `null`），双击打开必定黑屏，控制台报：

```
Access to script at 'file:///.../vendor/three.module.js' from origin 'null'
has been blocked by CORS policy: Cross origin requests are only supported
for protocol schemes: http, data, chrome-extension, https.
```

三种正确打开方式，任选其一：

| 方式 | 操作 | 说明 |
|---|---|---|
| **单文件版（最省事）** | 双击 `viewer_render.standalone.html` | 1.4MB，Three.js / addon / 图标包 / 业务代码全内联，零跨文件请求，`file://` 下直接跑 |
| **本地服务** | 双击 `启动本地预览.bat`，或 `python serve.py` | 起 8777 端口并自动开浏览器。开发时改完刷新即可 |
| **手工起服务** | `python -m http.server 8777` 后访问 `http://127.0.0.1:8777/viewer_render.html` | 等价于上面那条 |

`viewer_render.html` 里挂了 `file-warning.js`：一旦检测到 `file://` 协议会直接弹提示页，不再让人对着黑屏猜。

**改完页面记得重新生成单文件版**：`python build_standalone.py`
（可只打包单个页面：`python build_standalone.py render` / `python build_standalone.py explode`。
单文件版是生成物，不要手改；脚本会自动剔除 `file-warning.js`，否则单文件版自己也会误弹提示）

## 爆炸态查看器 `viewer_explode.html`（2026-11-20）

打开方式同上，单文件版 `viewer_explode.standalone.html`（1.44MB，双击即开）。

### 铁律：只做增量，绝不动外观和交互

`viewer_explode.html` 是 `viewer_render.html` 的**副本**，只做了三件事：

1. 机身几何按 6 个面切开（拆法见下）
2. 原本挂在 `device` 上的零件归到对应板块的 Group
3. 追加内部器件 + 爆炸驱动 + 一个滑块

**相机控制（`thetaUser=28, phiAccum=62, radius=9.5` + 四向 360° 折叠球坐标）、灯光、材质、屏幕 UI、点击热区、滚轮翻子页、`btnReset` / `btnSpin` 全部原样保留。**

### 机身拆分方案（关键）

黄金版机身是**一个整体** `RoundedBoxGeometry(W, H, D, 6, 0.14)`。要能爆炸就得拆，但拆得不巧就会有缝、有圆角差异、外观就走样了。

做法是**切分原始几何的三角形**，而不是重新拼 6 个盒子：

```js
function splitBodyGeometry(geo)   // 按三角形重心判定归属
```

| 板块 | 判定条件 | 爆炸方向 | 距离 |
|---|---|---|---|
| `lid` 上盖 | `gy >= H/2 - 0.115` | +Y | 2.05 |
| `bottom` 底板 | `gy <= -H/2 + 0.070` | -Y | 0.95 |
| `front` 前面板 | `gz >= D/2 - 0.062` | (0,-0.18,1) 归一化 | 1.30 |
| `back` 后面板 | `gz <= -D/2 + 0.062` | (0,0.10,-1) 归一化 | 1.55 |
| `left` 左侧板 | `gx <= -W/2 + 0.062` | -X | 1.60 |
| `right` 右侧板 | `gx >= W/2 - 0.062` | +X | 1.60 |

圆角过渡带里的三角形跨区，归给**距离最近**的那个面。
6 块共用同一份原始几何的顶点数据，拼合后与 `RoundedBoxGeometry` **逐三角形一致** —— 所以合拢态是同材质、同圆角、零缝隙。

材质只在 `explodeT > 0.001` 时才切 `DoubleSide`（炸开后要看内壁），合拢时保持 `FrontSide`，与黄金版渲染路径完全相同。

### 外观零变化怎么证明的

`pwtest/px_diff.js`：两页都隐藏所有 UI 面板 → 同视角同尺寸截图 → 逐像素比对。

```
1200×780 = 936000 像素
diffPx = 0   maxD = 0   avgD = 0   →  差异 0.0000%
```

加内腔钣金之后再测，仍是 0。**这条必须每次改完都跑。**

### 内部结构（8 个器件分区）

坐标由嘉伟提供的内部俯视照片换算：**照片竖直方向 → 机身宽度 W，水平方向 → 前后深度 D，图片下方 = 前面板 = +Z**。
内腔底面 `FLOOR = -H/2 + 0.070 = -0.505`、顶面 `CEIL = H/2 - 0.115 = 0.460`，所有器件底面贴合 `FLOOR`。

| id | 器件 | 中心 (x, z) | 尺寸 宽×深 |
|---|---|---|---|
| `fan` | 散热风扇 + 风道（7 叶，绕 Y 轴转） | (-0.82, -0.31) | 1.24 × 1.00 |
| `pipe` | 铜热管 ×4 + 铝鳍片 ×16 | (-1.53, -0.12) | 0.22 × 0.64 |
| `psu` | 电源模组 | ( 0.56, -0.36) | 1.06 × 0.82 |
| `mainboard` | 主控板 + 黑色鳍片散热器 | ( 1.47, -0.41) | 0.90 × 1.18 |
| `ledboard` | LED 驱动功率板（12 电容 + 6 电感） | ( 0.95,  0.78) | 1.86 × 1.30 |
| `engine` | 光源模组（合光引擎 + 准直筒） | (-1.26,  0.78) | 0.64 × 1.10 |
| `laser` | 激光模组 + 驱动小板 | (-0.55,  1.02) | 0.34 × 0.45 |
| `frontpcb` | 前面板内侧小板 | (-0.54,  1.36) | 1.28 × 0.24 |

另有 `gInnerFloor` 内腔钣金（底板 + 四角立柱 + 前后横梁 + 加强筋，**固定不爆炸**）和 `gHarness` 三色线束（`explodeT ≥ 0.9` 时隐藏）。

内部器件爆炸时是 `home + dir × dist × 0.55 × t` 再加 `+0.10t` 上浮，形成层次。

### 操作

- 底部橙色滑块拖动 0→100%，或点 `合拢 / 半拆 / 全拆`
- 其余交互与黄金版完全一致
- 调试接口：`window.__ex.set(1)` / `.get()` / `.cam()` / `.count()` / `.parts()` / `.shell()` / `.outliers()`

### 已验证（2026-11-20）

| 项 | 结果 |
|---|---|
| 合拢态 vs 黄金版逐像素（隐藏 UI） | **diffPx=0 / maxD=0 → 0.0000%** |
| mesh 总数 | 363（黄金版 353 + 内腔钣金 10） |
| 页面 runtime 报错 | 0 |
| 左键环绕 | `thetaUser 28 → -21`，`phiAccum 62 → 83`，radius 不变 |
| 右键平移 | target `[0,0,0] → [-0.48,0.36,0]`，theta/phi 不变 |
| 滚轮缩放 | `radius 9.5 → 8.74` |
| 复位 | 精确回到 `28 / 62 / 9.5 / [0,0,0]` |
| 单文件版 `file://` | 363 mesh 正常渲染，零错误，无误弹警告 |
| `viewer_render.html` | md5 始终 `d90ef66235b303aeb6ddd685c03923fa`，全程未被改动 |

### 打包

`build_standalone.py` 支持多页面：

```bash
python build_standalone.py            # 全部
python build_standalone.py render     # 只打黄金版
python build_standalone.py explode    # 只打爆炸态
```

两个页面都带 `ui_assets_embed.js`（图标包），所以 `PAGES` 里 `embed` 都是 `True`。


## 图片目录（2026-11-18 统一整理）

所有图片集中到 `device-3d/images/`，代码文件（html/js/py/glb）与图片分开：

```
device-3d/
├── images/
│   ├── ui/          53 张  # IMX 界面图标（原 ui_assets/），40×76 滑块图等
│   ├── photos/      15 张  # 实拍照片，按大件分母（原 photos/）
│   │   ├── 00_整机参考/
│   │   └── 01_光源主机/
│   ├── preview/     12 张  # 渲染输出截图（preview_*.png）
│   ├── validate/     3 张  # 模型验证截图（validation_*.png）
│   └── reference/    1 张  # 早期 AI 生成的产品参考图
├── ui_assets_embed.js      # 由 images/ui/ 生成的内联资源包（代码产物，留在根目录）
├── build_assets.py         # 生成上面那个文件
├── build_standalone.py     # 生成单文件版 viewer_render.standalone.html
├── serve.py                # 本地预览服务（起服务 + 自动开浏览器）
├── 启动本地预览.bat         # serve.py 的 Windows 双击壳
├── file-warning.js         # file:// 协议误开时的提示页
├── vendor/                 # Three.js 本地化
├── *.html                  # 7 个查看器 / 验证页
└── *.glb                   # 4 个模型（v2 未入库）
```

**改了图标怎么办**：PNG 丢进 `images/ui/` → `python build_assets.py` 重新生成内联包。
**不要手改 `ui_assets_embed.js`**，它每次都是全量重新生成。

**路径引用点（改动时三处都要同步）**：
| 文件 | 引用 |
|---|---|
| `build_assets.py` | `ASSETS = ROOT / "images" / "ui"` |
| `viewer_render.html` / `ui_sim.html`（含 `.golden` 副本） | `const ASSET='./images/ui/';` |
| `viewer_tex.html` | `images/photos/01_光源主机/...` |

## 照片目录约定

```
device-3d/images/photos/
├── 00_整机参考/      # 全貌展示图（不渲染，只做装配参考）
├── 01_光源主机/      # 当前：各角度照片 → 多视图 3D
├── 02_图像主机/      # 待提供
└── 03_显示屏/        # 待提供
```

每个独立大件各拍一套，每套 8~10 张：
正面 / 后 / 左 / 右 + 左前 / 右前 / 左后 / 右后 45° + 顶部 / 底部。

拍照要求：
1. 背景干净纯色（白墙/灰布），无杂物阴影 —— 便于算法抠出设备。
2. 光线均匀、避免反光（白色金属外壳 + 触摸屏最易反光，用柔光、别用直射闪光）。
3. 同一大件所有照片里设备朝向一致，别转来转去，否则多视图会错乱。

## 工作流

```
真实照片 → 按大件分文件夹
        → 每个大件单独 image-to-3D（--multi-view 多视图 + PBR 材质）
        → 按整机照片标定各件相对位置和比例
        → 打包成装配 GLB
        → 升级 viewer 为爆炸查看器（各件可单独拖动/拆装）
```

## 生成参数备忘

- 云端子代理：WorkBuddy `buddy-multimodal-generation` skill 的 `3d` 命令。
- 多视图格式：`--multi-view '[{"ViewType":"back","ViewImageBase64":"<纯base64>"}, ...]'`
  - `ViewType` 合法枚举只有 `back/left/right/top/bottom/left_front/right_front`（**无 front**）；正面作主图走 `image_base64`。
  - 字段名是 `ViewImageBase64` 不是 `ViewImageUrl`；且 `Prompt` 与图片互斥。
  - 单图分辨率 128~5000px、≤6MB。
- PBR：`--enable-pbr`；生成一件约 4~5 分钟。
- 策略：先跑通光源主机，确认效果再推进其余大件，避免风格不统一返工。
