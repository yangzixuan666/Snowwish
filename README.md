<p align="center"><strong>简体中文</strong> · <a href="README.en.md">English</a></p>

<h1 align="center">Snowwish · 粉雪圣诞与星跃白雪</h1>
<p align="center">一颗心，一颗星。选一棵树，写下今年的圣诞祝福。</p>

<p align="center">
  <a href="https://yangzixuan666.github.io/Snowwish/"><img src="pink.jpg" width="45%" alt="粉雪圣诞，粉色爱心和旋转的星光树"></a>
  <a href="https://yangzixuan666.github.io/Snowwish/white.html"><img src="white.jpg" width="45%" alt="星跃白雪，金色星星和冰白色圣诞树"></a>
</p>

| 版本 | 看动画 | 写贺卡 |
| --- | --- | --- |
| 粉雪圣诞 | [爱心从湖畔跳起，粉色星光沿着树枝盘旋](https://yangzixuan666.github.io/Snowwish/) | [写一张粉色贺卡](https://yangzixuan666.github.io/Snowwish/?write=1) |
| 星跃白雪 | [金星牵起冰白粒子，点亮树上的彩球](https://yangzixuan666.github.io/Snowwish/white.html) | [写一张白色贺卡](https://yangzixuan666.github.io/Snowwish/white.html?write=1) |

树长成后，左右拖动可以旋转视角。轻点树身，看星光拼出名字，再散成雪花。左侧逐行浮现的代码也是画面的一部分，会一起出现在导出的视频里。

## 把这场雪送给朋友

1. 点「写张圣诞贺卡」，填写署名、收件人和祝福。两个名字都可留空，祝福最多 120 个字符。
2. 点「生成圣诞贺卡」，点击预览图查看动画。
3. 选择「复制专属链接」或「微信海报」。想留作纪念，可以用「保存互动版」下载单文件 HTML，在浏览器里离线观看。

**关于隐私**　贺卡内容保存在网址的 `#s=` 片段中，页面无需数据库。编码可逆，任何拿到链接、海报或离线文件的人都能读到祝福。请勿填写敏感信息。

## 画质和视频

顶部的画质面板提供流畅、超清和 4K 三种模式，也能关闭极光与倒影，或显示实时帧率。实际播放速度取决于设备、浏览器和屏幕。

在支持 WebCodecs 和相应 H.264 编码规格的浏览器中，生成贺卡后可以导出 24 秒的无声竖屏 MP4。1080p 模式目标为 60 帧/秒，4K 模式目标为 240 帧/秒。4K 导出需要较多内存，建议在电脑上操作。手机内置浏览器无法保存视频时，可以分享链接或二维码。

## 本地运行

项目使用原生 JavaScript、WebGL 2 和 Canvas 2D，无需构建或配置密钥。用 Git 和 Python 3 可在本机预览。

```sh
git clone https://github.com/yangzixuan666/Snowwish.git
cd Snowwish
python3 -m http.server 8000 --bind 127.0.0.1
```

打开[本地粉色版](http://127.0.0.1:8000/)或[本地白色版](http://127.0.0.1:8000/white.html)。本机地址仅供预览，发给朋友的贺卡请在公开站点生成。

## 修改与部署

- [index.html](index.html) 和 [white.html](white.html) 分别定义两版的界面、字体和开场画面。`data-theme` 决定粒子配色和树顶造型。
- [snowwish.js](snowwish.js) 是两版共用的动画与贺卡逻辑。可以从 `leap`、`render`、`snowGreeting`、`posterURL` 开始阅读。
- [movie.js](movie.js) 负责逐帧编码。MP4 封装和二维码生成模块按需加载。

把根目录发布到 HTTPS 静态站点即可。使用 GitHub Pages 时，在 **Settings → Pages** 选择 **Deploy from a branch**，指定 `main` 和 `/ (root)`。如需发布自己的版本，请替换两份 README 中的演示地址。

## 许可

项目自有部分采用 [MIT 许可](LICENSE)，开发中使用了 AI 辅助编程。预览图由本项目渲染。开源版不包含背景音乐。

[第三方许可](THIRD-PARTY.txt) 包括 Vanilagy 的 mp4-muxer 和 Kazuhiko Arase 的 QR Code Generator（MIT），以及 Great Vibes 字体（SIL OFL 1.1）。

另一个冬日故事 · [Snowlight 雪光来信](https://github.com/yangzixuan666/Snowlight)
