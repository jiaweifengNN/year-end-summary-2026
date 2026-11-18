@echo off
chcp 65001 >nul
cd /d "%~dp0"
python serve.py
if errorlevel 1 (
  echo.
  echo 如果提示找不到 python，直接双击 viewer_render.standalone.html 也能看。
  pause
)
