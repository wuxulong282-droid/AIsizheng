' 启动AI思政平台 - VBS静默启动脚本
' 单端口模式：后端 API（3001）同时 serve 前端静态文件
Dim shell
Set shell = CreateObject("WScript.Shell")

' 启动后端（如果没在运行）
Dim portFree
portFree = True
Dim objWMIService, colItems
On Error Resume Next
Set objWMIService = GetObject("winmgmts:\\.\root\cimv2")
Set colItems = objWMIService.ExecQuery("SELECT * FROM Win32_Process WHERE Name='node.exe' AND CommandLine LIKE '%3001%'")
If colItems.Count > 0 Then portFree = False
On Error GoTo 0

If portFree Then
  shell.Run "cmd /c cd /d """ & Replace(WScript.ScriptFullName, WScript.ScriptName, "") & "backend"" && node server.js", 0, False
  WScript.Sleep 3000
End If

' 打开浏览器
WScript.Sleep 1000
shell.Run "http://localhost:3001"

Set shell = Nothing
