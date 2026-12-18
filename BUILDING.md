# 构建说明

本项目在 Windows 11 上使用 MSYS2 MinGW64 工具链构建，主要步骤：

## 依赖

- MSYS2（MinGW64，GCC 16.x / CMake / Ninja）
- Qt 6.6.0（minGW 64-bit，官方在线仓库 `qtbase`、`qtscxml`、`qttools`、`qttranslations` 包，含 `lrelease` 与 `qtbase_zh_CN.qm`）
- OpenConnect 9.12 源码（使用 GnuTLS 后端，`--with-stoken --without-openssl --without-libpskc --without-libproxy`）
- stoken 0.92 + libtomcrypt 1.18.2（GMP 后端；为兼容 nettle 4 / GMP 对 stoken configure.ac 做了小修补）
- GnuTLS、libxml2、spdlog（头文件模式，定义 `SPDLOG_HEADER_ONLY;FMT_HEADER_ONLY`）、QtSingleApplication（qt-solutions）

> 注意：为了让本地构建绕过上游依赖预编译包（`external/openconnect-*.zip`）的下载，`CMake/Includes/ProjectDependencies.cmake`、`ProjectExternals.cmake` 与 `src/CMakeLists.txt` 中使用了指向本地临时环境的路径/目标定义（如 `C:/ocbuild/...`）。在其他机器构建时请把这些路径改为你自己的依赖目录，或按上游方式准备 `external/` 预编译包后恢复对应逻辑。

## 翻译

```bash
lupdate src/*.cpp src/dialog/*.cpp src/dialog/*.ui -ts src/translations/openconnect-gui_zh_CN.ts
lrelease src/translations/openconnect-gui_zh_CN.ts -qm src/translations/openconnect-gui_zh_CN.qm
```

翻译文件通过 `src/openconnect-gui.qrc` 以 `/i18n/` 前缀嵌入资源，`src/main.cpp` 启动时用 `QTranslator` 加载。

## 配置与编译（示例）

```bash
cmake -G Ninja -S . -B build \
  -DCMAKE_BUILD_TYPE=Release \
  -DCMAKE_PREFIX_PATH="<Qt6.6.0>/mingw_64;<msys2>/mingw64" \
  -DQt6_DIR="<Qt6.6.0>/mingw_64/lib/cmake/Qt6"
cmake --build build --target openconnect-gui
```

## 安装包

使用 NSIS 3.x 打包（`makensis -INPUTCHARSET UTF8 installer.nsi`），脚本会收集运行时目录中的 exe、Qt DLL/插件、OpenConnect/GnuTLS/stoken/tomcrypt 等依赖、wintun.dll、vpnc-script.js，并注册卸载项。
