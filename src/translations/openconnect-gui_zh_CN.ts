<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
<context>
    <name>EditDialog</name>
    <message>
        <location filename="../dialog/editdialog.ui" line="14" />
        <source>Edit</source>
        <translation>编辑</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="25" />
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="32" />
        <source>This is a friendly name to distinguish the connection</source>
        <translation>用于区分此连接的易识别的名称</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="35" />
        <source>User friendly unique connection name</source>
        <translation>便于用户识别的唯一连接名称</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="42" />
        <source>Gateway</source>
        <translation>网关</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="49" />
        <source>Specify the hostname to connect to; a port may be specified after the host separated with a colon ':'</source>
        <translation>指定要连接的主机名；端口可在主机名后以冒号 ':' 分隔指定</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="58" />
        <source>https://my_server[:443]/[usergroup]</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="65" />
        <source>Username</source>
        <translation>用户名</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="72" />
        <source>Specify the username used in that gateway</source>
        <translation>指定在该网关中使用的用户名</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="117" />
        <source>Groupname</source>
        <translation>组名</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="155" />
        <source>CA Certificate</source>
        <translation>CA 证书</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="164" />
        <location filename="../dialog/editdialog.ui" line="290" />
        <location filename="../dialog/editdialog.ui" line="367" />
        <location filename="../dialog/editdialog.ui" line="465" />
        <location filename="../dialog/editdialog.ui" line="523" />
        <source>...</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="171" />
        <source>Specify the CA certificate, if any; by default the system CAs will be used</source>
        <translation>指定 CA 证书（如果有）；默认将使用系统 CA</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="174" />
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If not set, the system's trusted certificate storage will be used.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;如果未设置，将使用系统的受信任证书存储。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="104" />
        <location filename="../dialog/editdialog.ui" line="184" />
        <location filename="../dialog/editdialog.ui" line="227" />
        <location filename="../dialog/editdialog.ui" line="482" />
        <location filename="../dialog/editdialog.ui" line="543" />
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="79" />
        <source>Password</source>
        <translation>密码</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="88" />
        <source>Stored encrypted with the Windows user account (DPAPI). Leave blank to be asked every time.</source>
        <translation>使用 Windows 用户账户加密存储（DPAPI）。留空则每次连接时询问。</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="94" />
        <source>(Optional) Leave blank to ask on connect</source>
        <translation>（可选）留空则连接时询问</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="197" />
        <source>Server Certificate</source>
        <translation>服务器证书</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="240" />
        <source>OTP Token</source>
        <translation>OTP 令牌</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="272" />
        <source>STOKEN (RSA)</source>
        <translation>STOKEN (RSA)</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="280" />
        <source>This is the token code; should be a hex value (starting with 0x), or a value starting with 'base32:'</source>
        <translation>这是令牌码；应为十六进制值（以 0x 开头），或以 'base32:' 开头的值</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="303" />
        <source>VPN protocol</source>
        <translation>VPN 协议</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="336" />
        <source>Interface Name</source>
        <translation>接口名称</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="343" />
        <source>Override default interface name.

This can be useful in advanced scenarios, e.g. for setting up firewall 
or routing rules.

Leave blank for default (usually the server name when using wintun).</source>
        <translation>覆盖默认接口名称。

这在高级场景中可能有用，例如设置防火墙或路由规则。

留空则使用默认值（使用 wintun 时通常为服务器名称）。</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="351" />
        <source>(Optional) Override default interface name</source>
        <translation>（可选）覆盖默认接口名称</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="358" />
        <source>vpnc script</source>
        <translation>vpnc 脚本</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="374" />
        <source>Override default vpnc script.

This can be useful in advanced scenarios, e.g. for setting up firewall 
or routing rules.

Leave blank for default.</source>
        <translation>覆盖默认 vpnc 脚本。

这在高级场景中可能有用，例如设置防火墙或路由规则。

留空则使用默认值。</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="382" />
        <source>(Optional) Override default vpnc script</source>
        <translation>（可选）覆盖默认 vpnc 脚本</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="404" />
        <source>(Application Default)</source>
        <translation>（应用程序默认）</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="409" />
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="414" />
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="419" />
        <source>Debug</source>
        <translation>调试</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="424" />
        <source>Trace</source>
        <translation>跟踪</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="432" />
        <source>Log Level</source>
        <translation>日志级别</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="445" />
        <source>Local Certificate</source>
        <translation>本地证书</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="456" />
        <source>User Certificate</source>
        <translation>用户证书</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="472" />
        <source>Specify your certificate file, if any</source>
        <translation>指定你的证书文件（如果有）</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="511" />
        <source>User Key</source>
        <translation>用户密钥</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="533" />
        <source>Specify your key file if any; in case of a PKCS #12 file, you only need to set the certificate</source>
        <translation>指定你的密钥文件（如果有）；对于 PKCS #12 文件，只需设置证书</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="559" />
        <source>System Store</source>
        <translation>系统存储</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="590" />
        <source>Select</source>
        <translation>选择</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="597" />
        <source>Reset</source>
        <translation>重置</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="617" />
        <source>Reconnect timeout</source>
        <translation>重连超时</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="624" />
        <source>Keep reconnect attempts until so much seconds are elapsed.
The default timeout is 300 seconds, which means that openconnect can recover VPN connection after a temporary network down time of 300 seconds.</source>
        <translation>在这一秒数内持续尝试重连。
默认超时为 300 秒，这意味着 openconnect 可以在临时断网 300 秒后恢复 VPN 连接。</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="628" />
        <location filename="../dialog/editdialog.ui" line="651" />
        <source>s</source>
        <translation>秒</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="644" />
        <source>DTLS attempt period</source>
        <translation>DTLS 尝试间隔</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="668" />
        <source>Enable this to automatically minimize after connection</source>
        <translation>启用后连接后自动最小化</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="671" />
        <source>Minimize on Connect</source>
        <translation>连接时最小化</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="678" />
        <source>Enable non-interactive (batch) mode, e.g. skip the server banner prompt</source>
        <translation>启用后以非交互（批处理）模式运行，例如跳过连接时的服务器横幅提示</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="681" />
        <source>Batch mode</source>
        <translation>批处理模式</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="688" />
        <source>Disable UDP</source>
        <translation>禁用 UDP</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="695" />
        <source>Enable this to use the system's default proxy settings for this server</source>
        <translation>启用后对此服务器使用系统默认代理设置</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.ui" line="698" />
        <source>Use Proxy</source>
        <translation>使用代理</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="150" />
        <source>Some server information failed to load</source>
        <translation>部分服务器信息加载失败</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="212" />
        <source>You need to specify a gateway. E.g. vpn.example.com:443</source>
        <translation>你需要指定网关，例如 vpn.example.com:443</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="219" />
        <source>You need to specify a name for this connection. E.g. 'My company'</source>
        <translation>你需要为此连接指定名称，例如“我的公司”</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="226" />
        <source>Cannot import CA certificate.</source>
        <translation>无法导入 CA 证书。</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="239" />
        <source>Cannot import user key.</source>
        <translation>无法导入用户密钥。</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="250" />
        <source>Cannot import user certificate.</source>
        <translation>无法导入用户证书。</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="263" />
        <source>There is a client certificate specified but no key!</source>
        <translation>已指定客户端证书，但未指定密钥！</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="309" />
        <location filename="../dialog/editdialog.cpp" line="329" />
        <source>Open certificate</source>
        <translation>打开证书</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="310" />
        <source>Certificate Files (*.crt *.pem *.der *.p12)</source>
        <translation>证书文件 (*.crt *.pem *.der *.p12)</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="319" />
        <source>Open private key</source>
        <translation>打开私钥</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="320" />
        <source>Private key Files (*.key *.pem *.der *.p8 *.p12)</source>
        <translation>私钥文件 (*.key *.pem *.der *.p8 *.p12)</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="330" />
        <source>Certificate Files (*.crt *.pem *.der)</source>
        <translation>证书文件 (*.crt *.pem *.der)</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="442" />
        <source>Javascript Files (*.js)</source>
        <translation>JavaScript 文件 (*.js)</translation>
    </message>
    <message>
        <location filename="../dialog/editdialog.cpp" line="448" />
        <source>Select vpnc-script</source>
        <translation>选择 vpnc 脚本</translation>
    </message>
</context>
<context>
    <name>LogDialog</name>
    <message>
        <location filename="../dialog/logdialog.ui" line="14" />
        <source>View Log</source>
        <translation>查看日志</translation>
    </message>
    <message>
        <location filename="../dialog/logdialog.ui" line="51" />
        <source>&amp;Close</source>
        <translation>关闭(&amp;C)</translation>
    </message>
    <message>
        <location filename="../dialog/logdialog.ui" line="68" />
        <source>&amp;Copy</source>
        <translation>复制(&amp;C)</translation>
    </message>
    <message>
        <location filename="../dialog/logdialog.ui" line="75" />
        <source>Select &amp;All</source>
        <translation>全选(&amp;A)</translation>
    </message>
    <message>
        <location filename="../dialog/logdialog.ui" line="82" />
        <source>C&amp;lear</source>
        <translation>清除(&amp;L)</translation>
    </message>
    <message>
        <location filename="../dialog/logdialog.ui" line="102" />
        <source>Auto-scroll</source>
        <translation>自动滚动</translation>
    </message>
    <message>
        <location filename="../dialog/logdialog.cpp" line="87" />
        <source>Are you sure you want to clear the log?</source>
        <translation>确定要清除日志吗？</translation>
    </message>
</context>
<context>
    <name>MainWindow</name>
    <message>
        <location filename="../dialog/mainwindow.ui" line="77" />
        <source>Main</source>
        <translation>主要</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="109" />
        <source>Server:</source>
        <translation>服务器：</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="123" />
        <location filename="../dialog/mainwindow.ui" line="126" />
        <source>Edit</source>
        <translation>编辑</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="144" />
        <location filename="../dialog/mainwindow.cpp" line="640" />
        <source>Connect</source>
        <translation>连接</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="155" />
        <source>View log</source>
        <translation>查看日志</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="173" />
        <source>VPN Info</source>
        <translation>VPN 信息</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="187" />
        <source>IPv4:</source>
        <translation>IPv4：</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="204" />
        <source>IPv6:</source>
        <translation>IPv6：</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="221" />
        <source>DNS:</source>
        <translation>DNS：</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="238" />
        <source>Cipher:</source>
        <translation>加密算法：</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="252" />
        <source>DTLS Cipher:</source>
        <translation>DTLS 加密算法：</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="266" />
        <source>Download:</source>
        <translation>下载：</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="273" />
        <source>Upload:</source>
        <translation>上传：</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="317" />
        <source>&amp;File</source>
        <translation>文件(&amp;F)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="321" />
        <source>&amp;Profiles</source>
        <translation>配置(&amp;P)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="334" />
        <source>&amp;Help</source>
        <translation>帮助(&amp;H)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="346" />
        <source>&amp;View</source>
        <translation>视图(&amp;V)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="352" />
        <source>&amp;Settings</source>
        <translation>设置(&amp;S)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="356" />
        <source>Log Level</source>
        <translation>日志级别</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="378" />
        <source>&amp;Quit</source>
        <translation>退出(&amp;Q)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="381" />
        <source>Ctrl+Q</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="386" />
        <source>Check for &amp;Updates</source>
        <translation>检查更新(&amp;U)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="391" />
        <source>&amp;About</source>
        <translation>关于(&amp;A)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="394" />
        <source>Show the application's About info</source>
        <translation>显示应用程序的关于信息</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="399" />
        <source>Mi&amp;nimize</source>
        <translation>最小化(&amp;N)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="402" />
        <source>Minimize</source>
        <translation>最小化</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="407" />
        <source>&amp;Restore</source>
        <translation>还原(&amp;R)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="410" />
        <source>Restore</source>
        <translation>还原</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="419" />
        <source>&amp;New profile</source>
        <translation>新建配置(&amp;N)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="422" />
        <source>New quick connect profile</source>
        <translation>新建快速连接配置</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="425" />
        <source>Ctrl+N</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="434" />
        <source>&amp;Edit selected profile</source>
        <translation>编辑所选配置(&amp;E)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="437" />
        <source>Ctrl+E</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="446" />
        <source>&amp;Remove selected profile</source>
        <translation>删除所选配置(&amp;R)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="449" />
        <source>Ctrl+R</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="458" />
        <source>&amp;Log window</source>
        <translation>日志窗口(&amp;L)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="461" />
        <source>View log window</source>
        <translation>查看日志窗口</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="464" />
        <source>Ctrl+L</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="472" />
        <source>Minimize to the notification &amp;area</source>
        <translation>最小化到通知区域(&amp;A)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="480" />
        <source>Minimize instead of &amp;closing</source>
        <translation>最小化而不关闭(&amp;C)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="488" />
        <source>Start &amp;minimized</source>
        <translation>启动时最小化(&amp;M)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="493" />
        <source>&amp;Web site</source>
        <translation>网站(&amp;W)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="496" />
        <source>Opens the browser and go to OpenConnect VPN site</source>
        <translation>打开浏览器并访问 OpenConnect VPN 网站</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="501" />
        <source>&amp;License info</source>
        <translation>许可证信息(&amp;L)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="504" />
        <source>Information about license and build</source>
        <translation>关于许可证和构建的信息</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="515" />
        <source>&amp;Single instance mode</source>
        <translation>单实例模式(&amp;S)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="524" />
        <source>New profile (&amp;advanced)</source>
        <translation>新建配置（高级）(&amp;A)</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="527" />
        <source>New profile (advanced setup)</source>
        <translation>新建配置（高级设置）</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="530" />
        <source>Ctrl+Shift+N</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="535" />
        <source>Report an issue</source>
        <translation>报告问题</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="544" />
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="552" />
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="560" />
        <source>Debug</source>
        <translation>调试</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.ui" line="568" />
        <source>Trace</source>
        <translation>跟踪</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="158" />
        <source>System doesn't support tray icon</source>
        <translation>系统不支持托盘图标</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="171" />
        <source>(no servers to connect)</source>
        <translation>（无可连接的服务器）</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="184" />
        <source>Connect to...</source>
        <translation>连接到...</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="235" />
        <source>Connection failed</source>
        <translation>连接失败</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="236" />
        <source>Selected VPN profile '&lt;b&gt;%1&lt;/b&gt;' does not exist.</source>
        <translation>所选 VPN 配置“&lt;b&gt;%1&lt;/b&gt;”不存在。</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="444" />
        <source>New version available</source>
        <translation>有新版本可用</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="444" />
        <source>%1 version %2 is available!</source>
        <translation>%1 版本 %2 已发布！</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="556" />
        <location filename="../dialog/mainwindow.cpp" line="1008" />
        <source>Disconnect</source>
        <translation>断开连接</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="576" />
        <source>Connected</source>
        <translation>已连接</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="576" />
        <source>You are connected to </source>
        <translation>你已连接到 </translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="585" />
        <source>Connected to </source>
        <translation>已连接到 </translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="594" />
        <source>Connecting to </source>
        <translation>正在连接到 </translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="606" />
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="649" />
        <location filename="../dialog/mainwindow.cpp" line="653" />
        <location filename="../dialog/mainwindow.cpp" line="1023" />
        <source>Disconnected</source>
        <translation>已断开</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="649" />
        <source>You were disconnected from the VPN</source>
        <translation>你已与 VPN 断开连接</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="669" />
        <source>Disconnecting from </source>
        <translation>正在断开与 </translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="759" />
        <source>A previous VPN instance is still running (socket is active)</source>
        <translation>之前的 VPN 实例仍在运行（套接字处于活动状态）</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="766" />
        <source>A previous VPN instance is still running</source>
        <translation>之前的 VPN 实例仍在运行</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="773" />
        <source>You need to specify a gateway. e.g. vpn.example.com:443</source>
        <translation>你需要指定网关，例如 vpn.example.com:443</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="831" />
        <source>There was an issue initializing the VPN (%1).</source>
        <translation>初始化 VPN 时出现问题（%1）。</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="843" />
        <source>There was an issue establishing IPC with openconnect; try restarting the application.</source>
        <translation>与 openconnect 建立 IPC 通信时出现问题；请尝试重新启动应用程序。</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="867" />
        <source>Setting proxy to: %1</source>
        <translation>正在设置代理：%1</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="871" />
        <source>Unexpected error setting proxy</source>
        <translation>设置代理时出现意外错误</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1093" />
        <source>Are you sure you want to remove '%1' host?</source>
        <translation>确定要删除主机“%1”吗？</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1096" />
        <source>Remove</source>
        <translation>删除</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1117" />
        <location filename="../dialog/mainwindow.cpp" line="1150" />
        <source>Development snapshot &lt;i&gt;%1&lt;/i&gt; (%2 bit)&lt;br&gt;</source>
        <translation>开发快照 &lt;i&gt;%1&lt;/i&gt;（%2 位）&lt;br&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1118" />
        <location filename="../dialog/mainwindow.cpp" line="1151" />
        <source>Built at &lt;i&gt;%1&lt;/i&gt;&lt;br&gt;</source>
        <translation>构建于 &lt;i&gt;%1&lt;/i&gt;&lt;br&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1120" />
        <location filename="../dialog/mainwindow.cpp" line="1153" />
        <source>Version &lt;i&gt;%1&lt;/i&gt; (%2 bit)&lt;br&gt;</source>
        <translation>版本 &lt;i&gt;%1&lt;/i&gt;（%2 位）&lt;br&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1123" />
        <source>&lt;br&gt;&lt;i&gt;%1&lt;/i&gt; is free software developed by the OpenConnect GUI project community. See the license for more information.&lt;br&gt;</source>
        <translation>&lt;br&gt;&lt;i&gt;%1&lt;/i&gt; 是由 OpenConnect GUI 项目社区开发的自由软件。有关更多信息，请参阅许可证。&lt;br&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1125" />
        <source>&lt;br&gt;Visit &lt;a href="%1"&gt;our community web site&lt;/a&gt; for more information, to contribute, file a bug or suggest a new feature.&lt;br&gt;</source>
        <translation>&lt;br&gt;访问&lt;a href="%1"&gt;我们的社区网站&lt;/a&gt;了解更多信息、参与贡献、提交错误或建议新功能。&lt;br&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1127" />
        <source>About</source>
        <translation>关于</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1148" />
        <source>&lt;h3&gt;Current version&lt;/h3&gt;</source>
        <translation>&lt;h3&gt;当前版本&lt;/h3&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1156" />
        <source>&lt;h3&gt;Latest version&lt;/h3&gt;</source>
        <translation>&lt;h3&gt;最新版本&lt;/h3&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1158" />
        <source>N/A&lt;br&gt;</source>
        <translation>不适用&lt;br&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1161" />
        <source>Latest version is &lt;i&gt;%1&lt;/i&gt;&lt;br&gt;&lt;br&gt;</source>
        <translation>最新版本为 &lt;i&gt;%1&lt;/i&gt;&lt;br&gt;&lt;br&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1163" />
        <source>Download %1</source>
        <translation>下载 %1</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1166" />
        <source>Get %1</source>
        <translation>获取 %1</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1170" />
        <source>You are up to date. Latest version is %1.&lt;br&gt;</source>
        <translation>已是最新版本。最新版本为 %1。&lt;br&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1175" />
        <source>Check for updates</source>
        <translation>检查更新</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1191" />
        <source>Checking for latest version...</source>
        <translation>正在检查最新版本...</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1191" />
        <source>Abort</source>
        <translation>中止</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1215" />
        <source>&lt;br&gt;&lt;br&gt;Based on</source>
        <translation>&lt;br&gt;&lt;br&gt;基于</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1216" />
        <source>&lt;br&gt;- &lt;a href="https://www.infradead.org/openconnect"&gt;OpenConnect&lt;/a&gt; </source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1217" />
        <source>&lt;br&gt;- &lt;a href="https://www.gnutls.org"&gt;GnuTLS&lt;/a&gt; v</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1218" />
        <source>&lt;br&gt;- &lt;a href="https://github.com/gabime/spdlog"&gt;spdlog&lt;/a&gt; v%1.%2.%3</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1219" />
        <source>&lt;br&gt;- &lt;a href="https://www.qt.io"&gt;Qt&lt;/a&gt; v%1</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1221" />
        <source>&lt;br&gt;&lt;br&gt;%1&lt;br&gt;</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1222" />
        <source>&lt;br&gt;&lt;i&gt;%1&lt;/i&gt; comes with ABSOLUTELY NO WARRANTY. This is free software, and you are welcome to redistribute it under the conditions of the GNU General Public License version 2.&lt;br&gt;</source>
        <translation>&lt;br&gt;&lt;i&gt;%1&lt;/i&gt; 不提供任何担保。这是自由软件，欢迎你在 GNU 通用公共许可证第 2 版的条款下重新分发。&lt;br&gt;</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="1227" />
        <source>License</source>
        <translation>许可证</translation>
    </message>
</context>
<context>
    <name>NewProfileDialog</name>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="14" />
        <source>New profile</source>
        <translation>新建配置</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="25" />
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="40" />
        <source>This is a friendly name to distinguish the connection</source>
        <translation>用于区分此连接的易识别的名称</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="43" />
        <source>User friendly unique connection name</source>
        <translation>便于用户识别的唯一连接名称</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="50" />
        <source>&amp;Customize</source>
        <translation>自定义(&amp;C)</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="59" />
        <source>Gateway</source>
        <translation>网关</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="69" />
        <source>Specify the hostname to connect to; a port may be specified after the host separated with a colon ':'</source>
        <translation>指定要连接的主机名；端口可在主机名后以冒号 ':' 分隔指定</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="72" />
        <source>https://my_server[:443]/[usergroup]</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="82" />
        <source>VPN protocol</source>
        <translation>VPN 协议</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.ui" line="122" />
        <source>Note: you can anytime later edit profile details...</source>
        <translation>注意：稍后你可以随时编辑配置详情...</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.cpp" line="22" />
        <source>Save &amp;&amp; Connect</source>
        <translation>保存并连接</translation>
    </message>
    <message>
        <location filename="../dialog/NewProfileDialog.cpp" line="50" />
        <source>:%1</source>
        <translation type="unfinished" />
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../cert.cpp" line="210" />
        <source>pin-sha256:%1</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../key.cpp" line="64" />
        <location filename="../keypair.cpp" line="89" />
        <source>This file requires a password</source>
        <translation>此文件需要密码</translation>
    </message>
    <message>
        <location filename="../key.cpp" line="65" />
        <location filename="../keypair.cpp" line="90" />
        <source>Please enter your password</source>
        <translation>请输入你的密码</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="69" />
        <source>Could not get program path to elevate privileges.</source>
        <translation>无法获取用于提升权限的程序路径。</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="77" />
        <source>Failed to create authorization reference.</source>
        <translation>创建授权引用失败。</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="97" />
        <source>user</source>
        <translation>用户</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="99" />
        <source>security officer</source>
        <translation>安全管理员</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="102" />
        <source>Please enter the %1 PIN for %2.</source>
        <translation>请输入 %2 的 %1 PIN 码。</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="104" />
        <source> This is the FINAL try!</source>
        <translation> 这是最后一次尝试！</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="107" />
        <source> Only few tries before token lock!</source>
        <translation> 令牌锁定前仅剩几次尝试机会！</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="174" />
        <source>This program requires root privileges to fully function.</source>
        <translation>此程序需要 root 权限才能完整运行。</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="175" />
        <source>VPN connection establishment would fail.</source>
        <translation>VPN 连接将会失败。</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="182" />
        <source>%1 (%2) logging started...</source>
        <translation>%1（%2）日志记录已开始...</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="192" />
        <source>OpenConnect is a VPN client, that utilizes TLS and DTLS for secure session establishment, and is compatible with many VPN protocols.</source>
        <translation>OpenConnect 是一个 VPN 客户端，它使用 TLS 和 DTLS 建立安全会话，并兼容多种 VPN 协议。</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="198" />
        <source>auto-connect to existing profile &lt;name&gt;</source>
        <translation>自动连接到已有配置 &lt;name&gt;</translation>
    </message>
    <message>
        <location filename="../main.cpp" line="199" />
        <source>name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="116" />
        <source>Auth group selection</source>
        <translation>认证组选择</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="165" />
        <source>Form selection</source>
        <translation>表单选择</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="196" />
        <source>Username input</source>
        <translation>用户名输入</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="229" />
        <source>Password input</source>
        <translation>密码输入</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="270" />
        <source>Peer's certificate has invalid size!</source>
        <translation>对端证书大小无效！</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="276" />
        <source>Error getting peer's certificate hash</source>
        <translation>获取对端证书哈希时出错</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="303" />
        <source>peer is unknown</source>
        <translation>对端未知</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="305" />
        <source>Host: </source>
        <translation>主机：</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="305" />
        <source>
</source>
        <translation type="unfinished" />
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="308" />
        <source>This server's certificate cannot be validated with a trusted authority.&lt;br&gt;&lt;br&gt;&lt;b&gt;There is no guarantee that the server is the computer you think it is.&lt;/b&gt;

If the information provided below is valid and you use another way to validate it, hit 'Accurate information' to remember it and to carry on connecting.
If you cannot validate this information, hit &lt;b&gt;Cancel&lt;/b&gt; to abandon the connection.</source>
        <translation>无法使用受信任的机构验证此服务器的证书。&lt;br&gt;&lt;br&gt;&lt;b&gt;无法保证该服务器就是你认为的那台计算机。&lt;/b&gt;

如果以下提供的信息有效，并且你通过其他方式验证了它，请点击“信息准确无误”以记住该信息并继续连接。
如果你无法验证此信息，请点击 &lt;b&gt;取消&lt;/b&gt; 放弃连接。</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="314" />
        <source>Accurate information</source>
        <translation>信息准确无误</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="323" />
        <source>peer's key has changed!</source>
        <translation>对端的密钥已更改！</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="326" />
        <source>This peer is known and associated with a different key.It may be that the server has multiple keys or you are (or were in the past) under attack. Do you want to proceed?</source>
        <translation>此对端已知且关联了不同的密钥。可能是服务器拥有多个密钥，也可能你（现在或过去）正遭受攻击。是否继续？</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="330" />
        <source>Host: %1
%2</source>
        <translation>主机：%1
%2</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="331" />
        <source>The key was changed by the administrator</source>
        <translation>密钥已由管理员更改</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="340" />
        <source>Could not verify certificate: </source>
        <translation>无法验证证书：</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="347" />
        <source>saving peer's public key</source>
        <translation>正在保存对端的公钥</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="351" />
        <source>Could not store certificate: %1</source>
        <translation>无法存储证书：%1</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="417" />
        <source>Using generated interface name %1</source>
        <translation>正在使用生成的接口名称 %1</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="423" />
        <source>Error setting up the TUN device</source>
        <translation>设置 TUN 设备时出错</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="460" />
        <source>invalid socket</source>
        <translation>套接字无效</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="515" />
        <source>Error disabling DTLS (%1)</source>
        <translation>禁用 DTLS 时出错（%1）</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="552" />
        <source>Authentication error; cannot obtain cookie</source>
        <translation>认证错误；无法获取 Cookie</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="558" />
        <source>Error establishing the CSTP channel</source>
        <translation>建立 CSTP 通道时出错</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="566" />
        <source>Error setting up DTLS (%1)</source>
        <translation>设置 DTLS 时出错（%1）</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="573" />
        <source>. Cannot disable it (%1)</source>
        <translation>。无法禁用它（%1）</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="590" />
        <location filename="../dialog/mainwindow.cpp" line="628" />
        <source>Disconnected</source>
        <translation>已断开</translation>
    </message>
    <message>
        <location filename="../vpninfo.cpp" line="698" />
        <source>Accept</source>
        <translation>接受</translation>
    </message>
    <message>
        <location filename="../dialog/VpnProtocolModel.cpp" line="49" />
        <source>Unknown protocol: </source>
        <translation>未知协议：</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="365" />
        <source>term_thread: IPC error: %1</source>
        <translation>term_thread：IPC 错误：%1</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="406" />
        <source>Checking for current version</source>
        <translation>正在检查当前版本</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="422" />
        <source>Skipping automatic check for current version</source>
        <translation>跳过对当前版本的自动检查</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="434" />
        <source>Version location: %1</source>
        <translation>版本位置：%1</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="441" />
        <source>Latest available version is %1, current %2</source>
        <translation>最新可用版本为 %1，当前版本为 %2</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="447" />
        <source>Unable to identify current version from %1</source>
        <translation>无法从 %1 识别当前版本</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="450" />
        <source>Unable to identify current version: %1</source>
        <translation>无法识别当前版本：%1</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="705" />
        <source>Authentication failed in batch mode, retrying with batch mode disabled</source>
        <translation>批处理模式下认证失败，正在禁用批处理模式后重试</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="741" />
        <source>Disconnecting...</source>
        <translation>正在断开连接...</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="911" />
        <source>update_stats: IPC error: %1</source>
        <translation>update_stats：IPC 错误：%1</translation>
    </message>
    <message>
        <location filename="../dialog/mainwindow.cpp" line="916" />
        <source>update_stats: invalid socket</source>
        <translation>update_stats：套接字无效</translation>
    </message>
    <message>
        <location filename="../FileLogger.cpp" line="33" />
        <source>Log file init failed</source>
        <translation>日志文件初始化失败</translation>
    </message>
    <message>
        <location filename="../FileLogger.cpp" line="43" />
        <source>...logging finished</source>
        <translation>...日志记录已结束</translation>
    </message>
</context>
</TS>
