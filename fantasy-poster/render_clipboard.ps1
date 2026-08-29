[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
$src = "D:\【Sylas】\【zcode_personal】\【personal】nianzhongzongjie\year-end-summary-2026\fantasy-poster\年终总结_魔幻电影海报版.pptx"
$outDir = "D:\【Sylas】\【zcode_personal】\【personal】nianzhongzongjie\year-end-summary-2026\fantasy-poster\preview_clip"
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }
Get-ChildItem $outDir -Filter *.png | Remove-Item -Force
$pp = New-Object -ComObject PowerPoint.Application
try {
  $pp.Visible = [Microsoft.Office.Core.MsoTriState]::msoTrue
  $pres = $pp.Presentations.Open($src, [Microsoft.Office.Core.MsoTriState]::msoTrue, [Microsoft.Office.Core.MsoTriState]::msoFalse, [Microsoft.Office.Core.MsoTriState]::msoTrue)
  $n = $pres.Slides.Count
  for ($i = 1; $i -le $n; $i++) {
    [System.Windows.Forms.Clipboard]::Clear()
    $pres.Slides.Item($i).Copy()
    Start-Sleep -Milliseconds 300
    $img = [System.Windows.Forms.Clipboard]::GetImage()
    if ($null -eq $img) {
      Write-Output ("slide {0}: clipboard has no image" -f $i)
      continue
    }
    $name = Join-Path $outDir ("slide_" + $i.ToString("00") + ".png")
    $img.Save($name, [System.Drawing.Imaging.ImageFormat]::Png)
    $img.Dispose()
    Write-Output ("saved " + $name)
  }
  $pres.Close()
} finally {
  $pp.Quit()
  [System.Runtime.InteropServices.Marshal]::FinalReleaseComObject($pp) | Out-Null
}