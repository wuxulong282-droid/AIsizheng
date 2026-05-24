# 创建 AI思政教育平台 桌面快捷方式

Add-Type -AssemblyName System.Drawing

# 源图片路径
$pngPath = "C:\Users\武旭龙\Desktop\Gemini_Generated_Image_vdy4vivdy4vivdy4.png"
# 输出 ico 路径（项目目录下）
$icoPath = "C:\Users\武旭龙\.openclaw\workspace\AIsizheng\frontend\public\favicon.ico"

Write-Host "正在转换图标..." -ForegroundColor Cyan

# 加载 PNG
$img = [System.Drawing.Image]::FromFile($pngPath)

# 创建 64x64 位图
$bmp = New-Object System.Drawing.Bitmap 64, 64
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = 'HighQualityBicubic'
$g.DrawImage($img, 0, 0, 64, 64)
$g.Dispose()

# 保存为 PNG 内存流
$ms = New-Object System.IO.MemoryStream
$bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
$pngData = $ms.ToArray()
$ms.Dispose()

$bmp.Dispose()
$img.Dispose()

# 手动构造 ICO 文件头
$stream = [System.IO.File]::OpenWrite($icoPath)
$writer = [System.IO.BinaryWriter]::new($stream)

# ICO 头: reserved=0, type=1(ico), count=1
$writer.Write([byte]0); $writer.Write([byte]0)       # reserved
$writer.Write([byte]1); $writer.Write([byte]0)       # type=1 (ICO)
$writer.Write([byte]1); $writer.Write([byte]0)       # count=1

# 第一个目录项: 64x64, 32bpp, PNG 格式
$writer.Write([byte]64)                               # width
$writer.Write([byte]64)                               # height
$writer.Write([byte]0)                                # colors
$writer.Write([byte]0)                                # reserved
$writer.Write([int16]0)                               # planes
$writer.Write([int16]32)                              # bpp
$writer.Write([int]$pngData.Length)                   # size
$writer.Write(22)                                     # offset (ICO header + 16 bytes dir entry = 22)

# 写入 PNG 数据
$writer.Write($pngData)

$writer.Dispose()
$stream.Dispose()

Write-Host "ICO 图标已生成: $icoPath" -ForegroundColor Green

# 创建快捷方式
$wshell = New-Object -ComObject WScript.Shell
$shortcut = $wshell.CreateShortcut("C:\Users\武旭龙\Desktop\AI思政教育平台.lnk")
$shortcut.TargetPath = "http://localhost:3002"
$shortcut.IconLocation = "$icoPath, 0"
$shortcut.Description = "青思伴学 AI思政公益平台"
$shortcut.Save()

Write-Host "快捷方式已创建: 桌面 -> AI思政教育平台.lnk" -ForegroundColor Green
Write-Host "目标: http://localhost:3002" -ForegroundColor Gray
