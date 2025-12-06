# PowerShell script to create .env file
# Run this script: .\setup-env.ps1

$envContent = @"
MODNO_DB=mongodb://localhost:27017/ecommerce
JWT=my_super_secret_jwt_key_12345_abcdef
"@

$envFile = ".env"

if (Test-Path $envFile) {
    Write-Host ".env file already exists!" -ForegroundColor Yellow
    $overwrite = Read-Host "Do you want to overwrite it? (y/n)"
    if ($overwrite -ne "y") {
        Write-Host "Cancelled." -ForegroundColor Red
        exit
    }
}

$envContent | Out-File -FilePath $envFile -Encoding utf8
Write-Host ".env file created successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Edit .env file and update MODNO_DB with your MongoDB connection string" -ForegroundColor White
Write-Host "2. Update JWT with a secure random string" -ForegroundColor White
Write-Host "3. Make sure MongoDB is running" -ForegroundColor White
Write-Host "4. Restart your server: npm start" -ForegroundColor White




