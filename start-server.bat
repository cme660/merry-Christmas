@echo off
chcp 65001 >nul
title 圣诞树服务器
echo.
echo ========================================
echo          🎄 圣诞树服务器启动器 🎄
echo ========================================
echo.
echo 正在启动服务器...
echo.

REM 检查 Node.js 是否安装
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: 未找到 Node.js
    echo 请先安装 Node.js: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM 启动服务器
echo 🚀 启动中...
node server.mjs

echo.
echo 服务器已停止
pause