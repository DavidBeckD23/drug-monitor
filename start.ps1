# Drug Monitor App Startup Script
Write-Host "Starting Drug Monitor App..." -ForegroundColor Green
Write-Host ""

# Kill any existing Node.js processes
Write-Host "Killing existing Node.js processes..." -ForegroundColor Yellow
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Wait a moment
Start-Sleep -Seconds 2

# Check if port 3100 is free
Write-Host "Checking port 3100..." -ForegroundColor Yellow
$portCheck = netstat -ano | findstr ":3100"
if ($portCheck) {
    Write-Host "Port 3100 is still in use. Killing processes..." -ForegroundColor Red
    $pids = $portCheck | ForEach-Object { ($_ -split '\s+')[-1] } | Where-Object { $_ -ne "0" }
    $pids | ForEach-Object { 
        try { 
            Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue
            Write-Host "Killed process $_" -ForegroundColor Green
        } catch { }
    }
    Start-Sleep -Seconds 2
}

# Start the application
Write-Host "Starting application..." -ForegroundColor Green
npm start




