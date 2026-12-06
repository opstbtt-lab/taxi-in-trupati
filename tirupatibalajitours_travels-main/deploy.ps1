$ErrorActionPreference = "Stop"

$SshUser = "u925650159"
$SshHost = "82.180.140.139"
$SshPort = "65002"
$RemoteDir = "~/domains/taxi-in-tirupati.com/public_html"

Set-Location $PSScriptRoot

Write-Host "1/4 Building frontend..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw "Build failed." }

Write-Host "2/4 Creating deploy_frontend.zip..." -ForegroundColor Cyan
Remove-Item deploy_frontend.zip -ErrorAction SilentlyContinue
Compress-Archive -Path dist\* -DestinationPath deploy_frontend.zip

Write-Host "3/4 Uploading to $RemoteDir..." -ForegroundColor Cyan
scp -P $SshPort deploy_frontend.zip "${SshUser}@${SshHost}:${RemoteDir}/"
if ($LASTEXITCODE -ne 0) { throw "SCP upload failed." }

Write-Host "4/4 Extracting on server and cleaning up..." -ForegroundColor Cyan
ssh -p $SshPort "${SshUser}@${SshHost}" "cd $RemoteDir && rm -rf assets index.html && unzip -o deploy_frontend.zip && rm -f deploy_frontend.zip"
if ($LASTEXITCODE -ne 0) { throw "Remote extract failed." }

Write-Host "Deployed successfully to https://taxi-in-tirupati.com" -ForegroundColor Green
