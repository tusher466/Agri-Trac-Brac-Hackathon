#!/bin/bash
# Clear port 5173 — kill all node processes
echo "Killing node processes..."
taskkill //F //IM node.exe 2>/dev/null || powershell -Command "Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force"
sleep 1
echo "Checking port 5173..."
netstat -ano | findstr 5173 || echo "Port 5173 cleared — no process"
