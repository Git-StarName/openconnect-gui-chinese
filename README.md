# OpenConnect VPN 简体中文版（openconnect-gui-chinese）

基于 [openconnect-gui](https://gitlab.com/openconnect/openconnect-gui) v1.6.2 的 Windows 简体中文修改版。

## 新增/修改内容

- **简体中文界面**：完整翻译界面文本（231 条，含 Qt 标准按钮如 保存/取消/确定），翻译资源（`openconnect-gui_zh_CN.qm`、`qtbase_zh_CN.qm`）内嵌在 exe 中，启动即自动加载中文。
- **配置文件密码输入框**：在「编辑配置」对话框的「用户名」下方新增「密码」输入框。输入密码并保存后，连接时会自动使用已保存密码，无需每次弹窗输入；留空则恢复为每次连接时询问。密码通过 Windows DPAPI 加密存储（绑定当前 Windows 用户账户），不是明文。
- 补全了原版中写死未翻译的托盘提示、断线通知、输入框标题、部分日志文本等。
- 原版「Batch mode」复选框不再控制密码保存（仅控制批处理行为，如跳过服务器横幅提示），提示文字已同步更新。

## 安装

从本仓库的 [Releases](../../releases) 页面下载最新安装包：

`OpenConnect-GUI-xxxx-zh-CN-win64-setup.exe`

- 支持 Windows 10/11 64 位
- 支持 Cisco AnyConnect、Fortinet FortiGate、GlobalProtect、Pulse 等 OpenConnect 兼容协议（在「VPN 协议」中选择）。


## 许可证

本项目沿用上游的 GNU General Public License v2.0（见 [LICENSE.txt](LICENSE.txt)）。

包含的第三方组件：OpenConnect（LGPLv2.1+）、GnuTLS（LGPLv2.1+）、Qt 6.6.0（LGPLv3）、spdlog（MIT）、stoken（GPLv2）、libtomcrypt（Public Domain）、wintun（GPLv2 with exception）等，详见各组件许可。

## 上游

- 上游项目：https://gitlab.com/openconnect/openconnect-gui
- 上游说明文档：[README.upstream.md](README.upstream.md)
- 构建说明：[BUILDING.md](BUILDING.md)
