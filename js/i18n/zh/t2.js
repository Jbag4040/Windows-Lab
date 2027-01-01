/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t2, zh. The fields are explained at fill() in js/i18n.js.
export default {
 "r-objects": {
  "title": "改变了 shell 的那个想法",
  "body": "想象一下，你向同事要一个客户的电话号码，他给你的不是号码，而是电话簿某一页的照片。号码就在上面。你可以用眼睛找，也可以用剪刀把它剪下来。经典的 shell 就是这样工作的：每条命令打印一幅由字母组成的图画，下一条命令再剪出它需要的部分。这些剪刀叫做 `findstr`、`awk` 和 `cut`，它们一直好用，直到有人多加了一列。\n\n2002 年，Jeffrey Snover 在微软写了一篇文章，名叫 Monad Manifesto。他的提议很简单，也有点惊世骇俗：不要打印图画，把东西本身交过去。一个进程到达下一条命令时，仍然应该是一个进程，带着名称、标识号、启动时间和内存用量，每一项都有自己的标签。据他自己说，他因为坚持这件事而被降了职。2006 年，它以 **PowerShell** 的名字发布了。\n\n所以，你首先要忘掉的是屏幕。当 `Get-Service` 显示三列时，你看到的是一种礼貌。每一行背后都站着一个有十几个属性的对象，屏幕上的表格是在最后一刻才为人的眼睛做出来的。在那一刻之前，你可以用真正的值来筛选、排序、分组和计算。日期就是日期。数字就是数字。什么都不需要从别的东西里剪出来。\n\n这也解释了那些长长的名字。每个 cmdlet 都是一个**动词**、一个连字符和一个单数的**名词**：`Get-Service`、`Stop-Process`、`Test-NetConnection`。看起来要多打很多字，直到你发现，你能猜出从没见过的命令。既然有 `Get-Service`，那么要重新启动一个服务，你会怎么写？"
 },
 "t2-verbs": {
  "title": "动词-名词：猜猜这条命令",
  "body": "你的窗口现在运行的是 **PowerShell**。看提示符前面的字母 `PS` 就知道了。这里的命令叫做 **cmdlet**，它们都遵循同一个模式：一个来自固定列表的动词、一个连字符、一个单数名词。`Get` 只读取，什么也不改。`Set` 修改，`New` 创建，`Remove` 删除，`Test` 回答是或否。\n\n`Get-Command` 就是电话簿。用 `Get-Command -Noun Service` 按你关心的东西查找，或者用 `Get-Command -Verb Test` 按你想做的事情查找。星号在这里也能用：`Get-Command *firewall*`。大小写从来不重要，Tab 键会补全名称和参数，所以没有人会把这些长词完整打出来。",
  "task": "找出所有使用名词 `Service` 的命令，然后找出所有使用动词 `Test` 的命令。",
  "key": "不要死记命令。学会语法，然后去猜。",
  "linux": "没有真正对应的东西。最接近的是 `apropos`，但 Linux 的命令名不遵循任何语法，所以你猜不出来。",
  "anatomy": [
   "给我看命令",
   "它们的对象是",
   "服务"
  ]
 },
 "t2-help": {
  "title": "问机器",
  "body": "`Get-Help` 解释任何 cmdlet。单独使用时，它显示摘要和语法。加上 `-Examples`，它只显示示例，十次里有九次你要的就是这个。加上 `-Full`，它描述每一个参数。想了解某个概念的概况，可以看 `about_` 主题，例如 `Get-Help about_Operators`。\n\n读懂语法本身就是一门小手艺。方括号表示可选。`[[-Name] <Object>]` 的意思是这个参数可选，而且你甚至可以省略它的名字，只写值。`[-Force]` 没有值，它是一个**开关**：写上就表示是。在真实的机器上，请在提升权限的窗口里运行一次 `Update-Help`，因为 Windows 出厂时不带完整的帮助文本。",
  "task": "显示 `Get-Service` 的示例，然后显示 `Stop-Process` 的完整帮助，并阅读主题 `about_Comparison_Operators`。",
  "key": "先看示例：Get-Help 名称 -Examples。",
  "linux": "`Get-Help` 就是 `man`，而且 `help` 和 `man` 在这里甚至可以作为别名使用。"
 },
 "t2-files": {
  "title": "老习惯，新名字",
  "body": "上一章的一切都还能用，只是其中有些并不是它看上去的样子。你在这里输入 `dir` 时，用的是一个**别名**，也就是 `Get-ChildItem` 的昵称。`cd` 是 `Set-Location`，`copy` 是 `Copy-Item`，`del` 是 `Remove-Item`。连 `ls` 和 `cat` 都能用，因为 PowerShell 对来自 Linux 的客人很有礼貌。`Get-Alias dir` 会告诉你一个昵称的含义。\n\n名字一样，选项却不一样。`dir /s` 在这里会失败；PowerShell 的写法是 `Get-ChildItem -Recurse`。在键盘前用别名，那里你要快，而且只有你自己。在脚本和文档里写完整的名字，因为一年以后还得有人看得懂。新东西用 `New-Item` 创建：`New-Item C:\\Work -ItemType Directory`。",
  "task": "用 `Get-Alias` 查出 `dir` 和 `cat` 究竟是什么。用 `-Recurse` 列出 `C:\\Logs` 下面的所有 `.log` 文件。用 `New-Item` 创建文件夹 `C:\\Work`。",
  "key": "别名留给你的手指，全名留给你的读者。",
  "linux": "`ls`、`cat`、`cp`、`mv`、`rm` 和 `pwd` 都有别名，但 `ls -la` 没有。要看隐藏文件，需要 `-Force`。",
  "anatomy": [
   "列出里面的东西",
   "这个文件夹",
   "只要这样的名字",
   "以及下面的每个文件夹"
  ]
 },
 "t2-objects": {
  "title": "看看对象的里面",
  "body": "`Get-Service Spooler` 显示三列，但这一行背后的对象知道的多得多。`Get-Member` 列出一个对象拥有的东西：它的**属性**（你能读取的值）和它的**方法**（它能做的事）。`Select-Object` 挑出你想要的属性，`Format-List *` 显示全部属性。\n\n要使用单个值，就把命令放进圆括号，再加一个点：`(Get-Service Spooler).StartType`。把它读作“结果的启动类型”。这个小技巧取代了你在其他 shell 里要做的大部分文本裁剪。不知道属性叫什么的时候，不要猜：用管道把对象送给 `Get-Member`，看一看。",
  "task": "查看一个服务对象的成员。以列表形式显示服务 `Spooler` 的所有属性。然后用点号只打印它的 `StartType`。",
  "key": "屏幕显示的是摘要。Get-Member 显示的是真相。",
  "linux": "没有什么可比的。两个世界就在这里分道扬镳：没有 `awk`，没有 `cut`，也不用数列。",
  "anatomy": [
   "先运行这个，取它的结果",
   "的",
   "叫这个名字的属性"
  ]
 },
 "t2-where": {
  "title": "只留下重要的",
  "body": "`Where-Object` 是一道门。从左边来的每个对象都要接受检查，只有通过的才能继续。简短的写法读起来就像英语：`Get-Service | Where-Object Status -eq Stopped`。条件不止一个时，要用花括号里的脚本块，其中 `$_` 的意思是“我此刻正在看的对象”：`Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' }`。\n\nPowerShell 用单词来比较，因为 `>` 已经被文件占用了：`-eq` 等于，`-ne` 不等于，`-gt` 大于，`-lt` 小于，`-like` 使用通配符，`-match` 使用正则表达式。上面的例子值得原样记住。它能找出应该运行却没有运行的服务，而这正是面对任何一台出问题的 Windows 机器时要问的第一个问题。",
  "task": "列出已停止的服务。然后只列出那些虽然 `StartType` 是 `Automatic` 却停止了的服务，并把这个列表保存到 `C:\\Logs\\suspects.txt`。",
  "key": "是 Automatic 却 Stopped：对生病的机器要问的第一个问题。",
  "linux": "`Where-Object` 做的是 `grep` 做的事，但它问的是属性，而不是一行里的字母。",
  "anatomy": [
   "把每个服务送到",
   "一道门，它只放行这样的对象",
   "状态是 Stopped",
   ""
  ]
 },
 "t2-sort": {
  "title": "排序、分组、计数",
  "body": "三个 cmdlet 就能把列表变成答案。`Sort-Object WorkingSet -Descending` 把最大的放在最前面，`Select-Object -First 5` 保留列表的开头。`Group-Object Status` 统计每一种有多少个。`Measure-Object` 计数，加上 `-Property Length -Sum` 就能求和。\n\n顺序很重要。尽早筛选，让后面的步骤少干点活，然后排序，然后截取。PowerShell 也认识你平时思考用的单位：`1KB`、`1MB` 和 `1GB` 都是数字，所以 `Where-Object WorkingSet -gt 200MB` 照写就能用。不用计算器，也不用数零。",
  "task": "显示 `WorkingSet` 最大的五个进程。用 `Group-Object` 按 `Status` 统计服务的数量。然后用 `Measure-Object` 计算 `C:\\Logs` 中所有文件的总大小。",
  "key": "筛选，排序，截取。就按这个顺序。",
  "linux": "`sort | uniq -c | sort -rn | head` 变成了 `Group-Object | Sort-Object Count -Descending | Select-Object -First 10`。"
 },
 "r-format": {
  "title": "左边筛选，右边格式化",
  "body": "有一个错误，每个学 PowerShell 的人都会犯，而且恰好犯一次。你搭好了一条漂亮的管道，喜欢 `Format-Table` 的样子，于是在它后面接上 `Export-Csv`。文件里全是胡言乱语：像 `ClassId2e4f51ef21dd47e99d3c952918aff9cd` 这样的词。发生了什么？\n\n`Format-Table` 做的就是它名字说的事。它接过对象，把它们变成给人眼看的表格：列宽、换行、空格。经过它之后，服务已经不在了，只剩下排版指令。你等于是让下一条命令去导出画框。\n\n所以规则只有一句话，你会在世界上每个 PowerShell 团队里听到它：**左边筛选，右边格式化。**一切减少数据的操作都尽量往左放。一切让它变好看的操作都放在最后，或者干脆不要。如果输出要交给另一条命令，或者写进由程序读取的文件，就永远不需要 Format 类的 cmdlet。\n\n远程工作时，规则的左半句会变得很值钱。`Get-ADUser -Filter 'Department -eq \"Finance\"'` 向服务器要十二个人。`Get-ADUser -Filter * | Where-Object Department -eq Finance` 让服务器把四万人全部发给你，然后在你的机器上扔掉其中的大部分。结果看起来一样。你那位管网络的同事却能看出区别。\n\n在这个实验室里，把 `Format-Table` 放错位置，会得到一个空的或奇怪的文件，和现实中一样。故意试一次吧。故意犯的错误很便宜，而且你会记住。"
 },
 "t2-export": {
  "title": "把结果带走",
  "body": "屏幕上的东西，明天就没了。`Export-Csv` 把对象写成 Excel 能打开的表格，每个属性一列，所以要先用 `Select-Object` 选好列。`ConvertTo-Json` 生成网络服务使用的格式。`Out-File` 或 `>` 保存的正是你看到的文字。\n\n反方向也行得通，而这正是它强大起来的地方。`Import-Csv` 读取文件，重新给你**对象**，列名就是属性。所以，电子表格里的一份计算机清单不是一份文档。它是你下一条命令的输入。有一点要当心：来自 CSV 文件的一切都是文本，所以比较数字时要写 `[int]$_.Count -gt 5`。",
  "task": "把所有服务的 `Name`、`Status` 和 `StartType` 导出到 `C:\\Logs\\services.csv`。然后导入你的 `Documents\\inventory.csv`，只显示 `Site` 为 `Branch2` 的行。",
  "key": "CSV 文件是一份睡在磁盘上的对象清单。",
  "linux": "你大概用 `cut -d,` 解析过 CSV。在这里，引号里的逗号不再是陷阱。",
  "anatomy": [
   "取出服务",
   "保留两个属性",
   "并写成表格"
  ]
 },
 "t2-text": {
  "title": "读写文本",
  "body": "`Get-Content` 逐行读取文件。对日志来说，重要的是结尾：`Get-Content app.log -Tail 5`。加上 `-Wait`，它会保持打开，并在新行到来时显示出来，你就可以一边重启服务一边观察它。`Select-String` 在文件里搜索，并告诉你是哪个文件、哪一行：`Select-String ERROR *.log`。\n\n`Set-Content` 替换文件的内容，`Add-Content` 添加一行，和 `>` 与 `>>` 完全一样。要修改文件里的文字，就读取、替换、再写回去：`(Get-Content app.ini) -replace 'old', 'new' | Set-Content app.ini`。圆括号不是可有可无的。它们让 PowerShell 先读完，再开始写。",
  "task": "显示 `app.log` 的最后 3 行。在该文件夹的所有 `.log` 文件中搜索 `ERROR`。然后在文件 `agent.ini` 中把 `WEB99` 改成 `WEB01`。",
  "key": "读取，替换，写回。还有，留心圆括号。",
  "linux": "依次是 `tail -n 5`、`tail -f`、`grep -n` 和 `sed`。这里全都有，只是名字都更长。"
 },
 "t2-whatif": {
  "title": "删除之前先排练",
  "body": "会改变东西的命令懂得两个安全开关。`-WhatIf` 描述将会发生什么，但什么也不做。`-Confirm` 每一步之前都问一下。`Remove-Item C:\\Data\\*.tmp -WhatIf` 为每个文件打印一行：一份受害者名单，趁还没有受害者的时候。\n\n凡是由通配符或筛选条件决定影响范围的时候，都要用它。你输入带 `-WhatIf` 的命令，读一遍清单，按向上箭头，去掉开关，再按回车。这五秒钟是这一行里最便宜的保险。要删除旧文件，就把它和日期结合起来：`(Get-Date).AddDays(-30)` 是三十天前的那一刻，而 `LastWriteTime -lt` 那一刻就表示更旧。",
  "task": "在 `C:\\Logs\\Archive` 中，删除超过 45 天的日志。先用 `-WhatIf` 排练。十月的那个文件必须留下来。",
  "key": "-WhatIf 把灾难变成一份清单。",
  "linux": "Linux 没有通用的排练办法。有 `rsync --dry-run` 和 `apt -s`，但 `rm` 没有这样的仁慈。",
  "anatomy": [
   "每个归档的日志",
   "超过 45 天的",
   "删除",
   "但只是说给我听"
  ]
 },
 "t2-calc": {
  "title": "还不存在的列",
  "body": "`Get-Process` 给你的内存以字节为单位：`421527552`。你想要的是兆字节，取整，标题也短一些。对象没有这样的属性。于是你当场发明一个。\n\n凡是 `Select-Object` 期待一个名称的地方，你也可以给它一个有两项的小表：`Name`（或 `n`）是标题，`Expression`（或 `e`）是一段代码。在这段代码里，`$_` 就是此刻正经过的对象。PowerShell 把单位 `KB`、`MB`、`GB` 和 `TB` 当作数字，所以只要写 `$_.WorkingSet / 1MB`。剩下的交给 `[math]::Round(..., 1)`。",
  "task": "把所有进程的列表导出到 `C:\\Logs\\memory.csv`，恰好两列：`Name` 和 `MB`（以兆字节为单位的 `WorkingSet`，四舍五入为整数）。内存最多的进程排在第一位。",
  "key": "缺少的列，离你只有一张小表：名称和表达式。",
  "linux": "这正是 `awk '{ print $1, $6/1024 }'` 的用途，只是在这里你不用数列。",
  "anatomy": [
   "名称照原样取",
   "再加一个叫 MB 的新列",
   "为每个对象计算"
  ]
 },
 "t2-compare": {
  "title": "两份清单，一个差别",
  "body": "“星期五还好好的。”这句话里藏着一个绝妙的问题：今天有什么不同？如果你有一份星期五的清单，就不必去找答案。`Compare-Object` 读取两份清单，只显示不是两边都有的东西。\n\n结果有两列：东西本身，和一个箭头。`<=` 表示它只在第一份清单里，也就是参照清单。`=>` 表示只在第二份里。可以这样记：箭头指向拥有它的那份清单。加上 `-IncludeEqual`，你还能看到没有变化的东西，标记为 `==`。",
  "task": "比较星期五和星期一正在运行的服务（`C:\\Logs` 中的 `services-friday.txt` 和 `services-monday.txt`）。只把星期一**新出现**的服务的名称保存到 `C:\\Logs\\new.txt`，把缺少的那一个的名称保存到 `C:\\Logs\\missing.txt`。",
  "key": "留一份好日子的清单。箭头指向拥有它的那一边。",
  "linux": "`diff` 按顺序比较各行。`Compare-Object` 比较的是集合，所以顺序无关紧要。它更接近 `comm`。",
  "anatomy": [
   "显示差别",
   "第一份清单：原来的样子",
   "第二份清单：现在的样子"
  ]
 },
 "t2-json": {
  "title": "带花括号的数据",
  "body": "CSV 是一张表格，而世界并不总是一张表格。网络服务、云门户和现代程序说的是 **JSON**：名称和值放在花括号里，列表放在方括号里，一切都可以随某人的喜好层层嵌套。\n\n`ConvertFrom-Json` 把这样的文本变成对象。从那以后就是普通的 PowerShell，每往下一层加一个点：`$data.sites[0].city`。反方向是 `ConvertTo-Json`。记住参数 `-Depth`：默认只往下走两层，其余的会被悄悄变成垃圾。这是个经典的坑。",
  "task": "读取 `C:\\Data\\sites.json`。把计算机超过 10 台的站点导出到 `C:\\Data\\large-sites.csv`（包含它们的所有列）。然后把所有站点的计算机总数写入 `C:\\Data\\total.txt`。",
  "key": "进去的是 JSON，出来的是对象。回程时，想着 -Depth。",
  "linux": "在 Linux 上你会拿起 `jq`，它有自己的一套语言。在这里，这门语言你已经会了。",
  "anatomy": [
   "把文件作为一整段文本读取",
   "并从中生成对象",
   "里面的那个列表"
  ]
 },
 "t2-dates": {
  "title": "时间也可以计算",
  "body": "PowerShell 里的日期不是一段看起来像日期的文字。它是一个对象，你可以用它来计算。`(Get-Date).AddDays(-30)` 是三十天前，精确到秒。如果用一个日期减去另一个日期，你会得到一段**时间跨度**，它有 `Days` 和 `TotalHours` 这样的属性。\n\n这样，含糊的词就变得精确了。“旧文件”变成了 `Where-Object LastWriteTime -lt (Get-Date).AddDays(-30)`。文件名里请用 `-Format yyyy-MM-dd`。按这个顺序书写，日期会自己排好序，而且美国人和欧洲人不用打电话就能读懂同一个文件。",
  "task": "把 `C:\\Logs` 下面所有最后修改时间在 30 天以前的文件的完整名称保存到 `C:\\Logs\\old.txt`。然后在 `C:\\Logs\\days.txt` 中写下 2026 年 11 月 16 日和 2026 年 12 月 31 日之间有多少整天（用 `New-TimeSpan` 或减法）。",
  "key": "AddDays 加负数就是往回走。文件名里：年、月、日。",
  "linux": "`find -mtime +30` 和 `date -d \"30 days ago\"`。在那里，这些零件是文本；在这里，它们是知道自己是星期几的对象。",
  "anatomy": [
   "下面的所有文件",
   "最后修改时间早于",
   "三十天前"
  ]
 },
 "t2-sc-inventory": {
  "title": "场景：预算会议要用的数字",
  "body": "Sofia Brandt 主管财务部，正在规划明年。“我要的是清单，不是故事，”她写道，“你们清单上的机器，哪些是工作站，在哪栋楼，每栋楼有多少台？请给我一张表格。Excel 能打开的那种。”\n\n原始材料是 `Documents\\inventory.csv`。你可以打开它，用手指一个个数。下个月她还会再问。",
  "key": "如果有人还会再问，就把它做成一条管道，而不是一个下午。",
  "hint": "一段一段地搭建管道，每一段之后都看看结果：导入、筛选、排序、选择、导出。",
  "goals": [
   "创建 `Documents\\workstations.csv`，其中只有工作站，并且只有 `Name` 和 `Site` 两列。",
   "按站点对列表排序。",
   "创建 `Documents\\per-site.csv`，每个站点一行，并写明工作站数量（来自 `Group-Object` 的 `Name` 和 `Count` 列）。"
  ]
 },
 "t2-sc-log": {
  "title": "场景：悄悄失败的导入",
  "body": "仓库说，夜间的货运导入“有时会丢数据”。日志是 `C:\\Logs\\app.log`。Mara 有一个看法：“从来都不是只有一个问题。把错误分组，我们就知道是一件事经常发生，还是好几件事各发生一次。”\n\n她要两样东西：单独放在一个文件里的错误行，以及便条上的一句话，说明导入无法写入的是哪个文件。",
  "key": "把错误分组来读。两个原因看起来像一片混乱，但它们只是两个原因。",
  "hint": "Select-String 给出的对象有一个叫 Line 的属性，而每个列表都有一个叫 Count 的属性。",
  "goals": [
   "把所有 `ERROR` 行的文字（只要这些行，共四行）保存到 `C:\\Logs\\errors.txt`。",
   "创建 `C:\\Logs\\note.txt`，写上那个无法写入的文件的完整路径。",
   "在同一张便条里加上警告（`WARN`）的数量。"
  ]
 },
 "t2-sc-licenses": {
  "title": "场景：谁还需要这个？",
  "body": "Harborpine 每个月按人头为软件付费。财务主管给你发来一份清单 `C:\\Data\\licenses.csv`，并问道：“谁已经超过 **90 天**没有用过它了？我们每个月能省多少钱？”\n\n其中一个用户是一台投影仪。在这种清单里这很正常。记住，CSV 文件里的一切起初都是文本：要告诉 PowerShell 日期就是日期（`[datetime]$_.LastUsed`）。",
  "key": "只要你说出来，文本就会变成日期和数字：[datetime]、[int]。",
  "hint": "导入，按日期筛选，按费用排序，导出。然后把同一个变量里的费用加起来。",
  "goals": [
   "创建 `C:\\Data\\unused.csv`，包含上次使用在 90 天以前的许可证的所有列。",
   "按费用对这个列表排序，最贵的排在最前面。",
   "在 `C:\\Data\\answer.txt` 中写一句话，其中包含每月可以节省的总金额。",
   "不要改动原始清单。"
  ]
 },
 "t2-check": {
  "title": "知识检测：PowerShell",
  "q": [
   [
    "在 PowerShell 管道里传递的是什么？",
    [
     "带有属性和方法的对象",
     "一行行文本",
     "CSV 的行",
     "文件"
    ],
    "文本只在最后才为屏幕生成。在那之前，每一项都保留着自己的属性。"
   ],
   [
    "你想知道一个进程有哪些属性。你运行什么？",
    [
     "`Get-Process | Get-Member`",
     "`Get-Process /?`",
     "`Get-Process -List`",
     "`Get-Command Process`"
    ],
    "无论你用管道送进去什么，`Get-Member` 都会列出它的属性和方法。"
   ],
   [
    "哪条命令显示应该运行却没有运行的服务？",
    [
     "`Get-Service | Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' }`",
     "`Get-Service -Stopped -Automatic`",
     "`Get-Service | Where-Object Status = 'Stopped'`",
     "`Get-Service > Stopped`"
    ],
    "两个条件需要脚本块、`$_` 和 `-and`。符号 `=` 是赋值；比较要用 `-eq`。"
   ],
   [
    "你导出的 CSV 文件里有像 `ClassId2e4f51` 这样的怪词。为什么？",
    [
     "在 `Export-Csv` 前面有一个 Format 类的 cmdlet",
     "文件的编码不对",
     "Excel 把文件弄坏了",
     "服务的名字很奇怪"
    ],
    "`Format-Table` 把对象变成排版。左边筛选，右边格式化，导出之前永远不要格式化。"
   ],
   [
    "`Remove-Item C:\\Data\\*.tmp -WhatIf` 做什么？",
    [
     "它列出将被删除的内容，但什么也不删除",
     "它在每个文件之前都询问",
     "它把文件移到回收站",
     "它删除文件并写一份日志"
    ],
    "`-WhatIf` 是排练。会询问的开关是 `-Confirm`。"
   ],
   [
    "在 `(Get-Content a.txt) -replace 'x', 'y' | Set-Content a.txt` 中，为什么要给 `Get-Content` 加圆括号？",
    [
     "为了让文件在写入之前被完整读取",
     "为了运行得更快",
     "因为 `-replace` 只对数字有效",
     "它们是装饰"
    ],
    "没有圆括号，当 `Set-Content` 想替换文件时，文件仍处于打开读取的状态。"
   ],
   [
    "`Compare-Object $friday $monday` 显示 `WinRM`，箭头是 `=>`。这是什么意思？",
    [
     "`WinRM` 只在第二份清单 `$monday` 里",
     "`WinRM` 只在第一份清单 `$friday` 里",
     "`WinRM` 在两份清单里都有",
     "`WinRM` 在星期一的值更高"
    ],
    "箭头指向拥有它的那一边。"
   ],
   [
    "属性 `WorkingSet` 以字节为单位，怎样从它得到一个 `MB` 列？",
    [
     "`Select-Object Name, @{ n = 'MB'; e = { $_.WorkingSet / 1MB } }`",
     "`Select-Object Name, WorkingSet -As MB`",
     "`Select-Object Name, MB(WorkingSet)`",
     "`Format-Table Name, WorkingSet -Unit MB`"
    ],
    "计算属性有一个名称和一个表达式。"
   ],
   [
    "你用 `ConvertTo-Json` 转换一个嵌套很深的对象，里面的部分被截掉了。缺了什么？",
    [
     "`-Depth`，因为默认只往下走两层",
     "`-Recurse`，因为对象在文件夹里",
     "`-Raw`，因为文本有好几行",
     "`-Force`，因为那些部分是隐藏的"
    ],
    "默认深度是 2。更下面的一切都会变成没用的文本。"
   ],
   [
    "哪个表达式表示“超过 30 天”？",
    [
     "`LastWriteTime -lt (Get-Date).AddDays(-30)`",
     "`LastWriteTime -gt (Get-Date).AddDays(-30)`",
     "`LastWriteTime -lt (Get-Date).AddDays(30)`",
     "`LastWriteTime -eq '30 days'`"
    ],
    "更旧就是更早，更早就是小于。负号在时间里往回走。"
   ]
  ]
 }
};
