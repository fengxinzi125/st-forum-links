# ST 中文论坛旧帖直达

Tampermonkey 用户脚本 v1.2.0。打开 [STM32 官方实战经验分享](https://shequ.stmicroelectronics.cn/thread-576401-1-1.html) 时，脚本会把能识别的旧论坛链接改成新站地址，减少点击后被送回首页的情况。

## 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/)，在浏览器扩展设置中允许其运行用户脚本。
2. 打开 [ST-Forum.user.js](./ST-Forum.user.js)，在 GitHub 上点击 Raw 并确认安装。也可以复制全部代码，粘贴到油猴的新脚本编辑器并保存。
3. 刷新已打开的 ST 中文论坛页面。左下角显示脚本版本和处理次数，点击即可隐藏。

## 使用与验证

- 在汇总帖中点击第一篇以太网驱动文章，应打开[新站对应帖子](https://shequ.stmicroelectronics.cn/thread-588339-1-1.html)。
- 在 [M0 的 USART 波特率自动识别问题](https://shequ.stmicroelectronics.cn/thread-588342-1-1.html) 中，原先指向旧下载栏目的链接改为实战经验汇总帖。该入口提供替代导航，无法恢复原下载栏目。
- 按住 Alt 单击已改写的链接，可在新标签页打开原地址。

仅在 https://shequ.stmicroelectronics.cn/ 下运行，无需额外油猴 API 权限。支持部分 thread、article、viewthread 和指定栏目链接。处理次数只统计改写操作，无法保证帖子仍然存在或附件可下载。

本项目为非官方浏览器脚本，与 ST 无隶属关系。
