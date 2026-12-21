# Fly2Sun private moderation console. Run under the Windows account used during setup.
$ErrorActionPreference = 'Stop'
$path = Join-Path $env:LOCALAPPDATA 'Fly2Sun\admin.dpapi'
$key = Get-Content -LiteralPath $path | ConvertTo-SecureString
function Invoke-FlyModeration($payload) {
  $token = [Net.NetworkCredential]::new('', $key).Password
  $headers = @{Origin='https://fly2sun.eu.org'; Authorization="Bearer $token"}
  Invoke-RestMethod -Uri 'https://fly2sun.eu.org/api/guestbook/admin' -Method Post -Headers $headers -ContentType 'application/json' -Body ($payload | ConvertTo-Json -Compress)
}
$status='pending'
$before=0
while ($true) {
  $page=Invoke-FlyModeration @{action='list';status=$status;before=$before}
  Write-Host "Fly2Sun | $status | Private. Do not share IP addresses." -ForegroundColor Yellow
  foreach ($m in $page.items) {
    $date=[DateTimeOffset]::FromUnixTimeSeconds($m.created).ToLocalTime()
    Write-Host ("#{0} {1} {2}  IP: {3}  Region: {4}  Reply to: {5}" -f $m.id,$date,$m.name,$m.ip,$m.region,$m.parent) -ForegroundColor Cyan
    Write-Host $m.body
    Write-Host '---'
  }
  if (!$page.items.Count) { Write-Host 'No messages.' }
  $cmd = Read-Host 'a ID approve | d ID delete | b ID block 7d + delete | n next | p pending | v public | q quit'
  if ($cmd -eq 'q') { break }
  if ($cmd -eq 'n' -and $page.more) { $before=$page.items[-1].id;continue }
  if ($cmd -eq 'v') { $status='public';$before=0;continue }
  if ($cmd -eq 'p') { $status='pending';$before=0;continue }
  if ($cmd -match '^([adb])\s+(\d+)$') {
    $id=[int]$Matches[2]
    $action=@{a='approve';d='delete';b='block'}[$Matches[1]]
    if ($page.items.id -notcontains $id) { Write-Host 'Choose an ID on this page.';continue }
    if ($action -ne 'approve' -and (Read-Host "Confirm $action #$id including replies? Type YES") -cne 'YES') {continue}
    try { $null=Invoke-FlyModeration @{action=$action;id=$id} } catch {Write-Host 'Action failed. IP data may have expired.'}
  }
}
