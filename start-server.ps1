# 设置控制台编码
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "          🎄 圣诞树服务器启动器 🎄" -ForegroundColor Green  
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# 检查 Node.js 是否安装
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js 版本: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ 错误: 未找到 Node.js" -ForegroundColor Red
    Write-Host "请先安装 Node.js: https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "🚀 正在启动服务器..." -ForegroundColor Cyan
Write-Host ""

# 启动服务器
try {
    node server.mjs
} catch {
    Write-Host ""
    Write-Host "❌ 服务器启动失败" -ForegroundColor Red
    Write-Host "错误信息: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "服务器已停止" -ForegroundColor Yellow
Read-Host "按回车键退出"