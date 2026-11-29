# 在本机桌面创建「C 语言练习器」快捷方式
# 用法：.\make-shortcut.ps1 [-Desktop <输出目录>]
param(
    [string]$Desktop = [Environment]::GetFolderPath('Desktop'),
    [string]$Name = 'C 语言练习器'
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$target = Join-Path $root '启动-Windows.cmd'

if (-not (Test-Path $target)) {
    Write-Host "找不到启动脚本：$target" -ForegroundColor Red
    exit 1
}

$shell = New-Object -ComObject WScript.Shell
$lnk = Join-Path $Desktop ($Name + '.lnk')
$shortcut = $shell.CreateShortcut($lnk)
$shortcut.TargetPath = $target
$shortcut.WorkingDirectory = $root
$shortcut.IconLocation = "$env:SystemRoot\System32\shell32.dll,13"
$shortcut.Description = '本地 C 语言练习器 · 102 题真实判题'
$shortcut.Save()

Write-Host "已创建桌面快捷方式：" -ForegroundColor Green
Write-Host "  $lnk"
Write-Host "双击即可启动练习器（会打开一个命令行窗口，关掉就停止服务）。"
