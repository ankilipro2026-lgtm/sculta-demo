# Sculta Browser Lab

一个完全在浏览器本地运行的 Sculta 建模演示站。它使用
[`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta) 发布的
WASM 引擎，在浏览器中完成：

- Sculta-Pipe 参数化建模与严格事务执行
- 四视图或单视角无 GPU 预览
- 水密性、非流形边、顶点数、面数与耗时统计
- GLB、STL、3MF、STEP、SVG 和 PNG 导出

建模脚本不会上传到服务器，所有运行与导出均发生在访问者的浏览器中。

## 在线演示

<https://ankilipro2026-lgtm.github.io/sculta-demo/>

高细节 F-16C Fighting Falcon 交互式查看器：
<https://ankilipro2026-lgtm.github.io/sculta-demo/fighter.html>

## 本地运行

由于浏览器模块和 WASM 需要 HTTP 服务，请在仓库根目录运行：

```bash
python -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 部署

推送到 `main` 分支后，`.github/workflows/pages.yml` 会自动发布到 GitHub Pages。

## 第三方组件

- Sculta 3D `0.4.7` 的 `lib/edge.mjs` 与 `wasm/sculta.wasm`
- 上游项目：<https://github.com/wrong-nebula/sculta>
- 许可证：GPL-3.0-or-later（见 `LICENSE`）
- F-16 高细节基础模型：`huseyintutan/Multi-UAV-Cooperative-Target-Tracking`，GPLv3
- 交互式查看器：Google `@google/model-viewer` 4.4.0，Apache-2.0
