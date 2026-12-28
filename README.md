# 第九空域 · 交叉火力 3.4

架空海峡上空的单机 5 对 5 无尽空战。支持 WebGL2 的桌面浏览器可直接打开 [游戏入口](projects/azure/soundfield/index.html)，无需联网或安装依赖。

按 **Enter** 出击。W / S 控制油门，A / D 转向，E / Q 抬头与俯冲，Shift 加力。左键机炮，轻点右键发射，长按专注瞄准。Alt 打开战术图，G 调整按键和辅助，P 暂停，M 切换音效。首次播放需要点击或按键。

建议用立体声耳机体验。敌我战机、交火弹道和爆炸冲击波驱动空间音效。英文通话配中文字幕。音效为合成拟音和程序混音，包含 Sound 生成素材。Three.js 许可随可玩文件附带。

## 开发

[源文件及历史说明](source/azure/soundfield/README.md) 与 [可玩文件](projects/azure/soundfield/) 分开保存。以下命令在仓库根目录执行，使用 Node.js 20 和 npm。浏览器验证另需本机 Chrome。

```sh
npm install
npm run build
npm test
npm run test:audio
```

构建会更新可玩目录的 assets.js 和 flight.js。HTML 在可玩目录直接维护。音频测试使用本地浏览器录制本游戏混音到系统临时目录，不采集麦克风。
