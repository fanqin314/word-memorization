' Silent launcher: first argument is the full path of the watcher .ps1
Option Explicit
If WScript.Arguments.Count = 0 Then WScript.Quit 1
Dim sh, cmd
Set sh = CreateObject("WScript.Shell")
cmd = "powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File """ & WScript.Arguments(0) & """ -EnsureRunning"
sh.Run cmd, 0, False
