﻿[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
$base = "D:\\【Sylas】\\【zcode_personal】\\【personal】nianzhongzongjie\\year-end-summary-2026\\ppt-variants"
$decks = @("年终总结_日式和纸.pptx", "年终总结_瑞士国际主义.pptx", "年终总结_极简奢华.pptx")
Get-Process POWERPNT -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep 1
$pp = New-Object -ComObject PowerPoint.Application
try {
  $pp.Visible = [Microsoft.Office.Core.MsoTriState]::msoTrue
  foreach ($deck in $decks) {
    $src = Join-Path $base $deck
    $stem = [System.IO.Path]::GetFileNameWithoutExtension($deck)
    $outDir = Join-Path $base ("preview_" + $stem)
    if (Test-Path $outDir) { Remove-Item $outDir -Recurse -Force }
    New-Item -ItemType Directory -Path $outDir | Out-Null
    $pres = $null
    for ($attempt = 1; $attempt -le 6 -and $null -eq $pres; $attempt++) {
      try {
        $pres = $pp.Presentations.Open($src, [Microsoft.Office.Core.MsoTriState]::msoTrue, [Microsoft.Office.Core.MsoTriState]::msoFalse, [Microsoft.Office.Core.MsoTriState]::msoTrue)
      } catch { Write-Output ("open retry {0}: {1}" -f $attempt, $_.Exception.Message); Start-Sleep -Seconds 6 }
    }
    if ($null -eq $pres) { Write-Output ("FAIL open: " + $deck); continue }
    for ($i = 1; $i -le $pres.Slides.Count; $i++) {
      [System.Windows.Forms.Clipboard]::Clear()
      $pres.Slides.Item($i).Copy()
      Start-Sleep -Milliseconds 250
      $img = [System.Windows.Forms.Clipboard]::GetImage()
      if ($null -eq $img) { Write-Output ("  no image " + $i); continue }
      $name = Join-Path $outDir ("slide_" + $i.ToString("00") + ".png")
      $img.Save($name, [System.Drawing.Imaging.ImageFormat]::Png)
      $img.Dispose()
    }
    $pres.Close()
    Write-Output ("done: " + $stem)
  }
} finally {
  $pp.Quit()
  [System.Runtime.InteropServices.Marshal]::FinalReleaseComObject($pp) | Out-Null
}