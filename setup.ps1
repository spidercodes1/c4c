$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
Set-Location "C:\Users\asharipbek1\Desktop\Dashboard"
Write-Host "Installing dependencies..."
npm install
Write-Host ""
Write-Host "Starting dev server..."
npx vite --open
