@echo off
start "" chrome --app="file:///%~dp0index.html" || start "" "%~dp0index.html"
