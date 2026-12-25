<p align="center"><a href="README.md">简体中文</a> · <strong>English</strong></p>

<h1 align="center">Snowwish · Pink Snow & Winter Star</h1>
<p align="center">A heart or a star. Pick a tree and send someone a little snow.</p>

<p align="center">
  <a href="https://yangzixuan666.github.io/Snowwish/"><img src="pink.jpg" width="45%" alt="Pink Snow, a spiral of pink lights crowned with a heart"></a>
  <a href="https://yangzixuan666.github.io/Snowwish/white.html"><img src="white.jpg" width="45%" alt="Winter Star, a white tree crowned with a gold star"></a>
</p>

| Edition | Watch | Personalize |
| --- | --- | --- |
| Pink Snow | [A heart bounces up from the lakeshore and traces a pink spiral](https://yangzixuan666.github.io/Snowwish/) | [Write a pink card](https://yangzixuan666.github.io/Snowwish/?write=1) |
| Winter Star | [A gold star lights up the icy branches and ornaments](https://yangzixuan666.github.io/Snowwish/white.html) | [Write a white card](https://yangzixuan666.github.io/Snowwish/white.html?write=1) |

Once the tree has formed, drag sideways to turn it. Tap the tree to watch the lights spell out a name and dissolve into snowflakes. The faint lines of code on the left are drawn into the scene and appear in exported videos, too.

## Send a card

The interface is in Chinese. These labels will help you find your way.

1. Choose **写张圣诞贺卡** (write a card). Enter **署名** (sender), **送给** (recipient) and **圣诞祝福** (your wish). Names are optional. The message field accepts up to 120 characters.
2. Select **生成圣诞贺卡** (create card). Tap the preview to watch the animation.
3. Choose **复制专属链接** (copy link) or **微信海报** (QR poster). To keep an offline copy, select **保存互动版** and open the downloaded HTML file in a browser.

**Privacy** · The card is encoded in the `#s=` fragment of the URL. The app needs no database. Anyone with the link, QR poster or offline file can read the message. The encoding is reversible, so leave out sensitive details.

## Quality and export

The top panel lets you select smooth, high-definition or 4K rendering. You can also toggle the aurora and reflections or show live FPS. Playback speed depends on your device, browser and display.

Browsers with WebCodecs and a suitable H.264 encoder can render a 24-second silent portrait MP4. The two presets target 1080p at 60 fps and 4K at 240 fps. Use a desktop with ample memory for 4K. If an in-app browser cannot save the video, share a link or QR poster instead.

## Run locally

Snowwish uses plain JavaScript, WebGL 2 and Canvas 2D. No build step or API keys are required. This example uses Git and Python 3.

```sh
git clone https://github.com/yangzixuan666/Snowwish.git
cd Snowwish
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [Pink Snow](http://127.0.0.1:8000/) or [Winter Star](http://127.0.0.1:8000/white.html) locally. Local links point to your own device. Use a public deployment to create a card for someone else.

## Customize and deploy

- [index.html](index.html) and [white.html](white.html) contain each theme's interface, typeface and opening screen. The `data-theme` attribute selects the palette and tree topper.
- [snowwish.js](snowwish.js) drives both animations and the editor. Start with `leap`, `render`, `snowGreeting` and `posterURL`.
- [movie.js](movie.js) encodes the frames. The MP4 muxer and QR library load on demand.

Publish the root directory to a static HTTPS host. For GitHub Pages, go to **Settings → Pages**, choose **Deploy from a branch** and save `main` with `/ (root)`. Update the demo links in both README files if you publish a fork.

## License

The original parts of Snowwish are available under the [MIT license](LICENSE). Development included AI-assisted programming. The previews are frames rendered by Snowwish. This edition has no soundtrack.

[Third-party notices](THIRD-PARTY.txt) cover Vanilagy's mp4-muxer and Kazuhiko Arase's QR Code Generator (MIT), and the Great Vibes typeface (SIL OFL 1.1).

Another winter story · [Snowlight](https://github.com/yangzixuan666/Snowlight)
