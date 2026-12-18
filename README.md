# OpenConnect VPN 简体中文版（openconnect-gui-chinese）

基于 [openconnect-gui](https://gitlab.com/openconnect/openconnect-gui) v1.6.2 的 Windows 简体中文修改版。

## 新增/修改内容

- **简体中文界面**：完整翻译界面文本（231 条，含 Qt 标准按钮如 保存/取消/确定），翻译资源（`openconnect-gui_zh_CN.qm`、`qtbase_zh_CN.qm`）内嵌在 exe 中，启动即自动加载中文。
- **配置文件密码输入框**：在「编辑配置」对话框的「用户名」下方新增「密码」输入框。输入密码并保存后，连接时会自动使用已保存密码，无需每次弹窗输入；留空则恢复为每次连接时询问。密码通过 Windows DPAPI 加密存储（绑定当前 Windows 用户账户），不是明文。
- **STOKEN（RSA SecurID）支持**：重新编译的 `libopenconnect-5.dll` 带 `--with-stoken`，支持「OTP 令牌 → STOKEN (RSA)」。
- 补全了原版中写死未翻译的托盘提示、断线通知、输入框标题、部分日志文本等。
- 原版「Batch mode」复选框不再控制密码保存（仅控制批处理行为，如跳过服务器横幅提示），提示文字已同步更新。

## 安装

从本仓库的 [Releases](../../releases) 页面下载最新安装包：

`OpenConnect-GUI-1.6.2-zh-CN-win64-setup.exe`

- 支持 Windows 10/11 64 位
- 安装到 `C:\Program Files\OpenConnect-GUI`，创建开始菜单与桌面快捷方式，并在「设置 → 应用」中注册卸载项
- 程序以管理员权限运行（创建 VPN 虚拟网卡需要）
- 自包含全部运行时依赖：Qt 6.6.0、OpenConnect 9.12、GnuTLS、stoken、libtomcrypt、wintun 0.14.1、vpnc-script

## 使用

1. 首次使用点击主界面「编辑」或菜单「新建配置（高级）」，填写名称、网关、用户名、密码后点击「保存」。
2. 之后在服务器下拉框选择该配置，点击「连接」即可，无需再输入密码。
3. 如需修改或清除已保存密码，再次打开编辑配置修改密码框，或点击密码框右侧清除按钮后保存。
4. 支持 Cisco AnyConnect、Fortinet FortiGate、GlobalProtect、Pulse 等 OpenConnect 兼容协议（在「VPN 协议」中选择）。

## 许可证

本项目沿用上游的 GNU General Public License v2.0（见 [LICENSE.txt](LICENSE.txt)）。

包含的第三方组件：OpenConnect（LGPLv2.1+）、GnuTLS（LGPLv2.1+）、Qt 6.6.0（LGPLv3）、spdlog（MIT）、stoken（GPLv2）、libtomcrypt（Public Domain）、wintun（GPLv2 with exception）等，详见各组件许可。

## 上游

- 上游项目：https://gitlab.com/openconnect/openconnect-gui
- 上游说明文档：[README.upstream.md](README.upstream.md)
- 构建说明：[BUILDING.md](BUILDING.md)
