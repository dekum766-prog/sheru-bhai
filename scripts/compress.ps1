Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
function Convert-ToJpg([string]$src, [string]$dst, [int]$width, [long]$quality) {
  $img = [System.Drawing.Image]::FromFile($src)
  $h = [int][math]::Round($img.Height * $width / $img.Width)
  $bmp = New-Object System.Drawing.Bitmap($width, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, 0, 0, $width, $h)
  $g.Dispose()
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $quality)
  $bmp.Save($dst, $codec, $ep)
  $bmp.Dispose(); $img.Dispose()
}
$assets = Join-Path $root 'src\assets'
Convert-ToJpg (Join-Path $assets 'poster.png') (Join-Path $assets 'poster.jpg') 1600 82
Convert-ToJpg (Join-Path $assets 'preview.png') (Join-Path $assets 'preview.jpg') 1280 82
Convert-ToJpg (Join-Path $assets 'portraits\sheru.png') (Join-Path $assets 'portraits\sheru.jpg') 420 84
Convert-ToJpg (Join-Path $assets 'portraits\papa.png') (Join-Path $assets 'portraits\papa.jpg') 420 84
Convert-ToJpg (Join-Path $assets 'portraits\oggy.png') (Join-Path $assets 'portraits\oggy.jpg') 420 84
Get-ChildItem -Recurse $assets -Filter *.jpg | ForEach-Object { "{0}  {1:N0} KB" -f $_.FullName, ($_.Length/1KB) }
