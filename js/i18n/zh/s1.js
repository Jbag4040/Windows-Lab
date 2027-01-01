/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s1, zh. The fields are explained at fill() in js/i18n.js.
export default {
 "s-welcome": {
  "title": "椅子不见了",
  "body": "在第 1 部分里，你就坐在自己修理的计算机前。那很舒服，可工作并不是这个样子。Harborpine 的服务器放在一间没有理由谁也不会进去的房间里。仓库在两个小时路程之外。需要帮助的人在电话那头，而在你和问题之间，隔着一个网络、一道防火墙，还有一个信任的问题：那台机器凭什么听你的？\n\n这一部分按照工作提出问题的顺序来回答它们。首先你学习怎样到达一台机器，并在上面运行命令。然后你把它用在需要帮助的人身上，用在帐户、网络本身、服务器和安全上，最后让机器在没有你的时候自己完成。\n\n在这里你有了新的角色。从现在起，你坐在 `ADM01` 前，这是一台专为管理而存在的服务器，你用 `adm-{user}` 登录，也就是你的管理帐户。窗口是提升权限的。这意味着事情发生之前不会再有任何询问。你想要钥匙，钥匙就在这里。\n\n## 十一章\n\n- **1. 远程基础：**会话、一条命令对多台机器、SSH、远程桌面\n- **2. 远程服务台：**分诊、软件、打印机，还有人\n- **3. Active Directory：**帐户、组、策略、域控制器\n- **4. 网络服务：**DNS、DHCP、路由、一台交换机、数据包\n- **5. 服务器与存储：**角色、磁盘、共享、网站、证书\n- **6. 安全：**痕迹、密码、加固、有限的权限\n- **7. Microsoft 365：**Entra ID、邮件、许可证，以及从不在大楼里的设备\n- **8. 监控与诊断：**测量、比较，并弄懂一个夜晚\n- **9. 自动化：**别人信得过的脚本\n- **10. 虚拟机与恢复：**检查点、备份、回来的路\n- **11. 职业实务：**变更、文档、第一个值班之夜\n\n每一课都从全新的网络开始，所以你可以把 Harborpine 弄坏，需要多少次就多少次。试着至少需要一次。"
 },
 "s1-trust": {
  "title": "进入一台你永远见不到的机器的三条路",
  "body": "通往远程 Windows 机器的门有三扇，每一扇都有自己的性格。\n\n**PowerShell 远程处理**是正门。它使用名为 WinRM 的协议，端口 **5985**，用 HTTPS 时则是 5986，并且双向传送对象。它是为一条命令对一百台机器而生的。端口的名字看不出来，但只要机器属于同一个域，在 5985 上内容也是加密的。\n\n**SSH** 是来自 Unix 世界的客人，而 Windows 学会了它的语言。它监听端口 **22**，在所有系统之间都能用，也是三者中唯一连网络交换机也听得懂的。\n\n**远程桌面**在端口 **3389**，给你整个屏幕和一只鼠标。对于除了窗口什么都没有的程序，它好极了；对于任何需要做不止一次的事，它糟透了。它也是攻击者最先去试的门，所以凡是没人需要它的地方，它都应该关着。\n\n这三扇门背后是同一个问题：你是谁，谁说的？在域里，域控制器为你作担保，用的系统以看守冥界的三头犬命名：**Kerberos**。它认名称，不认地址。所以 `Enter-PSSession WEB01` 马上就成功，而 `Enter-PSSession 10.20.0.30` 却抱怨受信任的主机。请用名称。Kerberos 不跟数字说话。\n\n还有一条关于你自己的规则。你有两个帐户。用普通帐户看邮件、开网页。用管理帐户做管理，除此之外什么都不做。有毒的附件如果在你的普通帐户下打开，一个人会有糟糕的一天。如果在另一个帐户下打开，整个公司都会有。"
 },
 "s1-cred": {
  "title": "办什么事，用什么工牌",
  "body": "你在自己的工作站前，用**普通**帐户登录。试着从这里在服务器上运行一条命令：`Invoke-Command -ComputerName WEB01 -ScriptBlock { hostname }`。网络是通的，服务有应答，可你还是看到“Access is denied”。这是正确的。你的普通帐户在服务器上没有事情可做。\n\n`Get-Credential` 会询问另一个帐户，并把名称和密码保存在一个安全的对象里。你把它存进变量，用 `-Credential $cred` 交给需要它的命令。只有这些命令以更强的帐户运行。窗口里其他的一切依然普通，而这正是关键所在。",
  "task": "用你的普通帐户在 `WEB01` 上运行 `hostname`，并阅读错误。然后把 `HARBORPINE\\adm-{user}` 的凭据存入变量，再用这个凭据运行一次。",
  "key": "两个帐户：一个看邮件，一个管机器。永远不要混用。",
  "linux": "你会写 `ssh admin@web01 hostname`。在这里，帐户是一个可以反复使用的对象。",
  "anatomy": [
   "问一次，保存在变量里",
   "在这台服务器上",
   "以这个帐户",
   "运行这个"
  ]
 },
 "s1-enable": {
  "title": "为远程处理打开门",
  "body": "Windows **Server** 从一开始就接受 PowerShell 远程处理。**工作站**上的 Windows 则不接受，得有人允许它。在提升权限的窗口中，`Enable-PSRemoting` 一次做完所有的事：启动服务 `WinRM`，把它设为自动启动，并在防火墙中打开端口 5985。\n\n`Test-WSMan NAME` 是在不登录的情况下问一句“你准备好了吗？”。如果它用几行协议信息来回答，远程处理就能用。在公司里，你不会为此一张桌子一张桌子地走。组策略会为所有机器做好这件事，你在第 3 章会看到。但你应该亲手做过一次，这样才知道哪三样东西必须正确：**服务、启动类型、防火墙**。",
  "task": "测试这台工作站是否应答（`Test-WSMan localhost`）。启用远程处理。再测试一次，并用 `Get-Service` 检查 `WinRM` 是否自动启动。",
  "key": "远程处理需要三样东西：服务、它的启动类型，以及防火墙规则。",
  "linux": "这就是你安装 `openssh-server` 并打开端口 22 的时刻。"
 },
 "s1-enter": {
  "title": "走进那台机器",
  "body": "`Enter-PSSession WEB01` 在服务器上打开一个会话，从那以后，你输入的一切都在**那边**运行。提示符变成 `[WEB01]: PS C:\\...>`。方括号里的那个词，是你屏幕上最重要的词。因为在错误的窗口里操作而被意外重启的服务器，比任何病毒造成的都多。\n\n在会话里，你有服务器的磁盘、服务和日志，但没有桌面。`notepad` 会打开一个谁也看不见的窗口，所以它不能用。四处看看，做完你要做的事，然后用 `exit` 或 `Exit-PSSession` 离开。交互式会话是用来探索的。凡是你已经知道怎么做的事，下一课有更好的工具。",
  "task": "进入 `WEB01` 上的会话。查询 `hostname`，查看服务 `W3SVC`（网络服务器）和 System 日志的最近 3 个事件。然后离开。",
  "key": "读方括号里的名称。每一次。在按 Enter 之前。",
  "linux": "这就是 `ssh web01`，只是用对象代替了文本。"
 },
 "s1-many": {
  "title": "一句话，许多机器",
  "body": "`Invoke-Command` 把一个脚本块**同时**发给一台或一千台机器，并收集答案。`-ComputerName WEB01, FS01` 指明目标，花括号里装着要做的事。PowerShell 给每个结果加上属性 `PSComputerName`，这样你就知道是谁说了什么。\n\n想一想工作发生在哪里。在 `Invoke-Command FS01 { Get-Service | Where-Object Status -eq Stopped }` 中，由服务器筛选，然后发给你五个对象。如果筛选写在花括号外面，服务器会把全部发过来，由你在自己这边筛选。两者结果相同。只有前一种对网络有礼貌。**靠左筛选**现在有了第二层意思：在那边筛选。",
  "task": "用**一条**命令向 `DC01`、`FS01`、`WEB01` 和 `PRN01` 查询上次启动时间（在花括号里使用 `Get-CimInstance Win32_OperatingSystem`）。把计算机名和启动时间导出到 `C:\\Reports\\boot.csv`。",
  "key": "花括号里面是那边。花括号外面是这边。",
  "linux": "相当于对 `ssh` 做循环，或者 Ansible 的 ad hoc 模式，而且是内置的、并行的。",
  "anatomy": [
   "同时在两台机器上",
   "在那边运行这个",
   "在这边看答案"
  ]
 },
 "s1-using": {
  "title": "随身带点东西",
  "body": "另一台机器不认识你的变量。`$name = 'Spooler'; Invoke-Command WEB01 { Get-Service $name }` 查询的是一个没有名字的服务，因为在那边 `$name` 是空的。写成 `$using:name`，PowerShell 就会从这边取值，装进行李箱。\n\n第二种办法是带 `-ArgumentList` 的 `param` 块，你会在较旧的脚本里看到。如果要在同一台机器上做好几步，就打开一个会一直留着的会话：`$s = New-PSSession WEB01`。每个 `Invoke-Command -Session $s` 都在同一个地方运行，记得自己的变量，还省下重新登录的时间。`Copy-Item file -ToSession $s` 能通过它发送文件，哪怕没有任何文件共享。用 `Remove-PSSession $s` 关闭它。",
  "task": "把名称 `Spooler` 放进变量，用 `$using:` 向 `PRN01` 查询这个服务。然后打开到 `WEB01` 的会话 `$s`，在那边创建文件夹 `C:\\Tools`，通过会话把这边的 `C:\\Windows\\win.ini` 复制进去，再关闭会话。",
  "key": "$using: 把这边的值装进行李箱。",
  "linux": "用 `ssh` 传一个变量，你得跟引号搏斗。`$using:` 省去了这场搏斗。",
  "anatomy": [
   "这边的一个值",
   "在另一台机器上",
   "使用这边的值"
  ]
 },
 "s1-hop": {
  "title": "第二跳",
  "body": "这个错误让每一位 Windows 管理员都搭进去过一个晚上。在 `WEB01` 的会话里，你想打开 `FS01` 上的一个文件，它却说“Access is denied”。同一个帐户从你的桌前打开同一个文件却没问题。权限一点错也没有。\n\n解释是这样的：`WEB01` 知道你**就是**你，因为域是这么说的。但你没有把密码给它，所以它没法向第三台机器证明你的身份。这就是**第二跳**（second hop），它是一种保护。否则，你访问过的每台服务器都能以你的名义行事。最好的答案是避开这一跳：从你的桌前分别询问两台机器，或者用两个会话自己把文件带过去。有一个开关可以把密码一起送过去（CredSSP）。别碰它，因为一台被攻陷的服务器就会因此拥有你的管理帐户。",
  "task": "看一看这个错误：**在** `WEB01` **上**运行 `Get-ChildItem \\\\FS01\\Software`。然后不用第二跳来解决：从你的桌前操作，把 `vpn-client.msi` 从 `\\\\FS01\\Software` 复制到 `WEB01` 的 `C:\\Windows\\Temp`。",
  "key": "不要让你的密码去旅行。两个地方都自己去。",
  "linux": "在 SSH 里，这就是代理转发的问题，建议也一样：能绕开，就别用。",
  "anatomy": [
   "域为你担保",
   "第一跳：可以",
   "第二跳：WEB01 无法为你担保"
  ]
 },
 "s1-ssh": {
  "title": "用密钥的 SSH",
  "body": "Windows Server 2025 已经自带 OpenSSH 服务器，只是关着。启动服务 `sshd`，设为自动，并在防火墙中允许端口 22。之后，`ssh adm-{user}@WEB01` 就能从 Windows、Linux 和手机上使用了。\n\n密码可以猜到，密钥不能。`ssh-keygen -t ed25519` 生成一对密钥。私有的那一半留在你的 `.ssh` 文件夹里，永远不离开这台机器。公开的那一半（`.pub`）放到服务器上。Windows 在这里有一条让 Linux 用户吃惊的特殊规则：对于 **Administrators** 组的成员，密钥不在用户文件夹里，而是所有人共用一个文件：`C:\\ProgramData\\ssh\\administrators_authorized_keys`。",
  "task": "在 `WEB01` 上：启动 `sshd`，设为自动，并允许 TCP 端口 22 入站。在这边用 `ssh-keygen -t ed25519` 生成密钥对。把你的公钥放进 `WEB01` 上正确的文件，然后运行 `ssh adm-{user}@WEB01 hostname`。",
  "key": "私钥从不旅行。对管理员来说，公钥放在 ProgramData。",
  "linux": "工具都一样，只有 `administrators_authorized_keys` 例外，它为管理员取代了 `~/.ssh/authorized_keys`。",
  "anatomy": [
   "连接",
   "以这个用户，到这台机器",
   "运行一条命令就回来"
  ]
 },
 "s1-rdp": {
  "title": "打开远程桌面，再把它关上",
  "body": "有时程序除了窗口什么都没有，你就需要屏幕。远程桌面默认是关闭的，打开它要两步。在注册表中，值 `fDenyTSConnections` 必须是 `0`：没有被拒绝就是被允许。而且防火墙组 `Remote Desktop` 必须启用。\n\n这两步都可以从远处用一条 `Invoke-Command` 完成。然后用 `mstsc /v:WEB01` 连接。用完之后，把门再关上。两年前“只为今天”打开的远程桌面端口，是攻击者最常用的入口之一。`quser /server:WEB01` 显示谁登录着，也显示谁只是断开了连接，却让会话继续运行。",
  "task": "在 `WEB01` 上允许远程桌面（注册表和防火墙），并用 `Test-NetConnection WEB01 -Port 3389` 证明。然后再把它关上：值为 `1`，禁用防火墙组。",
  "key": "fDeny = 0 表示允许。谁开的门，谁来关。",
  "linux": "没有同样流行的对应物。X11 转发从来没能走进办公室。",
  "anatomy": [
   "在这个注册表项里",
   "不拒绝连接",
   "并为它打开防火墙"
  ]
 },
 "s1-cim": {
  "title": "不搬进去也能问",
  "body": "`Invoke-Command` 会暂时搬进另一台机器，在那里运行点什么。很多时候你并不想运行什么。你只想知道点什么：多少内存，什么型号，从什么时候开始。为此有更安静的办法。`Get-CimInstance` 询问的是每个 Windows 都为自己保存的**数据库**，而且它可以通过网络来问。\n\n那些表的名字很长。`Win32_OperatingSystem` 知道版本和上次启动。`Win32_ComputerSystem` 知道型号和内存。`Win32_BIOS` 知道序列号。`Win32_LogicalDisk` 知道驱动器。\n\n如果你要对同一批机器问好几个问题，就打开一次 **CIM 会话**，然后重复使用。这样登录只发生一次，而不是每次都来。许多其他命令也认得参数 `-CimSession`：`Get-Volume`、`Get-NetAdapter`、`Get-SmbShare`、`Get-ScheduledTask`。",
  "task": "打开到 `WS-021`、`WS-033` 和 `WS-047` 的 CIM 会话。通过它们读取操作系统（`Win32_OperatingSystem`）和 BIOS（`Win32_BIOS`）。把 `PSComputerName` 和 `SerialNumber` 保存到 `C:\\Reports\\serials.csv`。然后关闭会话。",
  "key": "想知道什么：Get-CimInstance。想做什么：Invoke-Command。",
  "linux": "没有完全一样的东西。最近的亲戚是 `dmidecode`、`/proc` 和 `/sys`，只不过这里把它们收进了一个用同一种语言的数据库。",
  "anatomy": [
   "打开两个会话",
   "读取这张表",
   "在两台机器上",
   "再把它们关上"
  ]
 },
 "s1-carry": {
  "title": "把文件带过门",
  "body": "有时文件要去另一台机器，或者从那里过来。老办法是管理共享：`\\\\WS-021\\C$` 就是另一台计算机的 C: 盘，只对管理员开放。`Copy-Item` 把它当作普通文件夹对待。它需要端口 445。\n\n在许多网络里，计算机之间的这个端口是关闭的，而且理由充分，因为恶意软件很喜欢它。这时，你就从已经打开的那扇门送文件：会话。`Copy-Item -ToSession $s` 把它送过去，`-FromSession $s` 把它取回来。\n\n注意方向。开头的路径永远属于文件**所在**的那一边，而 `-Destination` 属于它要**去**的那一边。",
  "task": "打开到 `WS-021` 的会话。把那边的 `C:\\Logs\\agent.log` 取到你计算机上的 `C:\\Reports`。然后把 `C:\\Reports\\agent.conf` 送到 `WS-021` 的 `C:\\ProgramData`。关闭会话。",
  "key": "ToSession 送过去，FromSession 取回来。第一个路径是文件所在的地方。",
  "linux": "就是 `scp file host:` 和 `scp host:file .`，只不过会话是一个变量。",
  "anatomy": [
   "打开一个会话",
   "这边的这个文件",
   "放进那边的这个文件夹",
   "通过这扇门"
  ]
 },
 "s1-winrs": {
  "title": "那把小小的旧钥匙",
  "body": "总有一天，你会坐在一台只有命令提示符的机器前，或者发现一个 2009 年的批处理文件，谁也不敢碰。为此有 **winrs**：远程处理的小妹妹，专为 `cmd` 准备。它使用同一个服务和同一个端口 5985。\n\n`winrs -r:WS-021 ipconfig` 在那边运行一条命令，并在这边显示答案。你得到的是文本，不是对象。快速看一眼已经够了，而且很好输入。\n\n有些老工具连这个都不需要。`tasklist /s WS-021`、`query user /server:WS-021`、`sc \\\\WS-021 query Spooler`、`shutdown /m \\\\WS-021`：它们都自己去问，走的是别的端口。请注意，它们每一个都用自己的方式来写计算机名。PowerShell 就是为受够了这些的人发明的。",
  "task": "在命令提示符中：用 `winrs` 在 `WS-033` 上运行 `hostname` 和 `ipconfig`。然后用 `tasklist /s` 查询同一台计算机的进程，并用 `sc` 查询它的服务 `Spooler`。",
  "key": "从 cmd 快速看一眼，用 winrs。其他一切，用 Invoke-Command。",
  "linux": "`ssh host command`，仅此而已。",
  "anatomy": [
   "通过 WinRM 运行",
   "在这台机器上",
   "这条命令"
  ]
 },
 "s1-sc-silent": {
  "title": "场景：不让你进门的服务器",
  "body": "`Invoke-Command PRN01 { hostname }` 昨天还能用。今天打印服务器拒绝了。大家还能打印，所以它活着。有人昨晚在上面“改进了安全性”，而那个人正在飞机上。\n\n正门从里面锁上了。但在 PowerShell 出现很久以前，Windows 就有远程工具，而且它们走另一扇门。想想那条老命令，它接受前面带两个反斜杠的名称。",
  "key": "永远要知道第二扇门。PowerShell 打不开时，sc.exe \\\\NAME 打得开。",
  "hint": "sc.exe \\\\SERVER 通过 RPC 直接跟服务管理器对话。它不需要 WinRM。",
  "goals": [
   "表明服务器活着，但端口 5985 没有应答。",
   "用不需要 WinRM 的工具找出原因。",
   "修好这个服务，让它现在能运行，重启之后也能运行。",
   "证明它：通过 PowerShell 远程处理在 `PRN01` 上运行 `hostname`。"
  ]
 },
 "s1-sc-inventory": {
  "title": "场景：我们到底有些什么？",
  "body": "保险公司想知道 Harborpine 拥有哪些服务器，运行哪个版本的 Windows，系统盘上还有多少可用空间。“中午之前，”邮件上写着，而它是 11:20 到的。\n\n一次问它们全部：`DC01`、`DC02`、`FS01`、`WEB01`、`PRN01` 和 `HV01`。其中一台此刻正被搬到另一个机架，不会应答。这一点保险公司也应该知道，而不是收到一份悄悄少了一台机器的清单。",
  "key": "报告必须说出它不知道的事。少一行，是出于礼貌的谎言。",
  "hint": "在花括号里构造一个带三个属性的 [pscustomobject]。然后把你的清单和返回的名称作比较。",
  "goals": [
   "创建 `C:\\Reports\\servers.csv`，每台应答的服务器一行。必须包含名称、Windows 版本（`Caption`）和 C 盘的可用空间。",
   "把没有应答的服务器名称写入 `C:\\Reports\\missing.txt`。"
  ]
 },
 "s1-sc-fivefiles": {
  "title": "场景：五个同名的文件",
  "body": "标签程序的供应商想看每台工作站的日志。“请把那五个文件发给我们。”在 `WS-021`、`WS-033`、`WS-047`、`BR2-WS03` 和 `BR2-WS07` 每一台计算机上，它都叫 `C:\\ProgramData\\LabelHub\\service.log`。\n\n同一个名字出现五次：如果你直接把它们复制到一个文件夹，最后只会剩下一个。给每个文件加上它所属计算机的名称。",
  "key": "从许多地方收集，并把来源写进名称。",
  "hint": "对名称做循环，并把计算机名写进目标文件名。",
  "goals": [
   "把五份日志全部取到 `C:\\Reports\\logs`，文件名中带有计算机名（例如 `WS-021.log`）。",
   "查出哪些计算机上有 `ERROR`，把它们的名称写入 `C:\\Reports\\label-errors.txt`，每行一个。",
   "你没有更改那些计算机上的任何东西。"
  ]
 },
 "s1-check": {
  "title": "知识检测：远程基础",
  "q": [
   [
    "PowerShell 远程处理默认使用哪个端口？",
    [
     "5985",
     "3389",
     "22",
     "443"
    ],
    "5985 是基于 HTTP 的 WinRM，在域中内容是加密的。5986 是基于 HTTPS 的 WinRM。"
   ],
   [
    "`Invoke-Command WEB01 { Get-Service $name }` 没有返回有用的东西，尽管 `$name` 有值。为什么？",
    [
     "变量只存在于这边；要写 `$using:name`",
     "这个服务不存在",
     "远程处理禁止使用变量",
     "花括号必须是圆括号"
    ],
    "脚本块在另一个地方运行。`$using:` 会把值带过去。"
   ],
   [
    "为什么 `Enter-PSSession WEB01` 可以，`Enter-PSSession 10.20.0.30` 却失败？",
    [
     "Kerberos 认名称；用地址则需要 TrustedHosts 或 HTTPS",
     "地址不对",
     "端口 5985 对地址是关闭的",
     "DNS 坏了"
    ],
    "域可以为名称担保，不能为数字担保。"
   ],
   [
    "在 WEB01 的会话里你打不开 FS01 上的共享，从你的桌前却可以。这是什么？",
    [
     "第二跳：WEB01 无法向 FS01 证明你的身份",
     "共享上的权限不对",
     "服务器之间有防火墙",
     "缺少驱动器号"
    ],
    "你的密码没有发给 WEB01，而这是好事。"
   ],
   [
    "为了给网络省力，筛选应该放在哪里？",
    [
     "在 `Invoke-Command` 的花括号里",
     "在 `Invoke-Command` 之后，在你这边",
     "在单独的脚本里",
     "在导出的文件里"
    ],
    "在花括号里，由远程机器筛选，并且只发送结果。"
   ],
   [
    "服务器上的 WinRM 停止了。你怎样从远处启动它？",
    [
     "`sc.exe \\\\SERVER start WinRM`",
     "`Enter-PSSession SERVER`",
     "`Invoke-Command SERVER { Start-Service WinRM }`",
     "`Test-WSMan SERVER`"
    ],
    "另外三个自己就需要 WinRM。`sc.exe` 使用 RPC。"
   ],
   [
    "你只想知道三台计算机的序列号。哪个最合适？",
    [
     "`Get-CimInstance Win32_BIOS -ComputerName ...`",
     "`Enter-PSSession`，三次",
     "`Restart-Computer`",
     "`Copy-Item -FromSession`"
    ],
    "想知道什么，就问机器的数据库。不必搬进去。"
   ],
   [
    "你和某台计算机之间的端口 445 是关闭的，但远程处理可以用。你怎样把文件送过去？",
    [
     "`Copy-Item ... -ToSession $s`",
     "`Copy-Item ... \\\\PC\\C$`",
     "对所有人打开端口 445",
     "这是不可能的"
    ],
    "会话是一扇已经打开的门，它能运送文件。"
   ],
   [
    "你坐在一台只有 `cmd` 的机器前。怎样在 `WS-021` 上运行 `ipconfig`？",
    [
     "`winrs -r:WS-021 ipconfig`",
     "`ipconfig \\\\WS-021`",
     "`cd \\\\WS-021`",
     "`ping WS-021 ipconfig`"
    ],
    "winrs 就是命令提示符的远程处理，走的是同一个服务。"
   ]
  ]
 }
};
