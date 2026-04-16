<#
.SYNOPSIS
    Bulk-creates Exchange Online shared mailboxes from a CSV file.

.PARAMETER AdminEmail
    The administrator email used to connect to Exchange Online.

.PARAMETER CsvPath
    Path to the input CSV file. Must contain 'Email' and 'Name' columns.

.PARAMETER OutputCsv
    Path for the output CSV file containing credentials. Defaults to mailbox_credentials.csv.

.EXAMPLE
    .\create_mailboxes.ps1 -AdminEmail admin@contoso.com -CsvPath .\mailboxes.csv
    .\create_mailboxes.ps1 -AdminEmail admin@contoso.com -CsvPath .\mailboxes.csv -OutputCsv .\output.csv
#>

param(
    [Parameter(Mandatory = $true)]
    [string]$AdminEmail,

    [Parameter(Mandatory = $true)]
    [string]$CsvPath,

    [string]$OutputCsv = "mailbox_credentials.csv"
)

# ---------------------------------------------------------------------------
# Function: New-RandomPassword
# Generates a 16-character password containing uppercase, lowercase, digits,
# and special characters.
# ---------------------------------------------------------------------------
function New-RandomPassword {
    $upper   = [char[]]'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    $lower   = [char[]]'abcdefghijklmnopqrstuvwxyz'
    $digits  = [char[]]'0123456789'
    $special = [char[]]'!@#$%^&*'
    $all     = $upper + $lower + $digits + $special

    # Guarantee at least one character from each required set
    $chars = @(
        $upper   | Get-Random
        $lower   | Get-Random
        $digits  | Get-Random
        $special | Get-Random
    )

    # Fill remaining 12 characters from the full pool
    for ($i = 0; $i -lt 12; $i++) {
        $chars += $all | Get-Random
    }

    # Shuffle and join
    $password = ($chars | Sort-Object { Get-Random }) -join ''
    return $password
}

# ---------------------------------------------------------------------------
# Ensure ExchangeOnlineManagement module is available
# ---------------------------------------------------------------------------
Write-Host "Checking for ExchangeOnlineManagement module..." -ForegroundColor Yellow

if (-not (Get-Module -ListAvailable -Name ExchangeOnlineManagement)) {
    Write-Host "Module not found. Installing ExchangeOnlineManagement..." -ForegroundColor Yellow
    try {
        Install-Module ExchangeOnlineManagement -Force -AllowClobber -Scope CurrentUser -ErrorAction Stop
        Write-Host "Module installed successfully." -ForegroundColor Green
    }
    catch {
        Write-Host "ERROR: Failed to install ExchangeOnlineManagement module: $_" -ForegroundColor Red
        exit 1
    }
}

Import-Module ExchangeOnlineManagement -ErrorAction Stop
Write-Host "ExchangeOnlineManagement module loaded." -ForegroundColor Green

# ---------------------------------------------------------------------------
# Validate input CSV path
# ---------------------------------------------------------------------------
if (-not (Test-Path -Path $CsvPath)) {
    Write-Host "ERROR: CSV file not found at path: $CsvPath" -ForegroundColor Red
    exit 1
}

# ---------------------------------------------------------------------------
# Connect to Exchange Online
# ---------------------------------------------------------------------------
Write-Host "Connecting to Exchange Online as $AdminEmail..." -ForegroundColor Yellow
try {
    Connect-ExchangeOnline -UserPrincipalName $AdminEmail -ErrorAction Stop
    Write-Host "Connected to Exchange Online." -ForegroundColor Green
}
catch {
    Write-Host "ERROR: Failed to connect to Exchange Online: $_" -ForegroundColor Red
    exit 1
}

# ---------------------------------------------------------------------------
# Read input CSV
# ---------------------------------------------------------------------------
Write-Host "Reading CSV from: $CsvPath" -ForegroundColor Yellow
$users = Import-Csv -Path $CsvPath

if ($users.Count -eq 0) {
    Write-Host "WARNING: CSV file contains no rows. Nothing to process." -ForegroundColor Yellow
    Disconnect-ExchangeOnline -Confirm:$false
    exit 0
}

Write-Host "Found $($users.Count) record(s) to process." -ForegroundColor Yellow

# ---------------------------------------------------------------------------
# Create mailboxes
# ---------------------------------------------------------------------------
$results     = @()
$successCount = 0
$errorCount   = 0

foreach ($user in $users) {
    $email = $user.Email
    $name  = $user.Name

    if ([string]::IsNullOrWhiteSpace($email) -or [string]::IsNullOrWhiteSpace($name)) {
        Write-Host "  SKIP: Row with missing Email or Name (Email='$email', Name='$name')." -ForegroundColor Yellow
        continue
    }

    Write-Host "  Processing: $name <$email>..." -ForegroundColor Yellow

    try {
        New-Mailbox -Shared -Name $name -PrimarySmtpAddress $email -ErrorAction Stop | Out-Null

        $password = New-RandomPassword

        $results += [PSCustomObject]@{
            Email    = $email
            Password = $password
            Name     = $name
            Type     = "Shared"
        }

        $successCount++
        Write-Host "  [OK] Mailbox created: $name <$email>" -ForegroundColor Green
    }
    catch {
        $errorCount++
        Write-Host "  [ERROR] Failed to create mailbox for $name <$email>: $_" -ForegroundColor Red

        $results += [PSCustomObject]@{
            Email    = $email
            Password = "ERROR: $_"
            Name     = $name
            Type     = "Shared"
        }
    }
}

# ---------------------------------------------------------------------------
# Export results to CSV
# ---------------------------------------------------------------------------
Write-Host "Exporting results to: $OutputCsv" -ForegroundColor Yellow
$results | Export-Csv -Path $OutputCsv -NoTypeInformation
Write-Host "Results exported." -ForegroundColor Green

# ---------------------------------------------------------------------------
# Disconnect from Exchange Online
# ---------------------------------------------------------------------------
Write-Host "Disconnecting from Exchange Online..." -ForegroundColor Yellow
try {
    Disconnect-ExchangeOnline -Confirm:$false
    Write-Host "Disconnected." -ForegroundColor Green
}
catch {
    Write-Host "WARNING: Error during disconnect: $_" -ForegroundColor Yellow
}

# ---------------------------------------------------------------------------
# Summary
# ---------------------------------------------------------------------------
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Total processed : $($users.Count)" -ForegroundColor Cyan
Write-Host "  Successful      : $successCount" -ForegroundColor Green
Write-Host "  Errors          : $errorCount" -ForegroundColor $(if ($errorCount -gt 0) { "Red" } else { "Green" })
Write-Host "  Output file     : $OutputCsv" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
