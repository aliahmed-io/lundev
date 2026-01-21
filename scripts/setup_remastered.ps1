
$files = @(
    @{ Name = "leather"; Url = "https://ambientcg.com/get?file=Leather008_2K-JPG.zip"; Match = "Leather008" },
    @{ Name = "wood"; Url = "https://ambientcg.com/get?file=Wood062_2K-JPG.zip"; Match = "Wood062" },
    @{ Name = "velvet"; Url = "https://ambientcg.com/get?file=Fabric019_2K-JPG.zip"; Match = "Fabric019" }
)

foreach ($item in $files) {
    $zipPath = "d:\lundev\public\textures\$($item.Name).zip"
    $destDir = "d:\lundev\public\textures\$($item.Name)"
    
    # Create dir
    New-Item -ItemType Directory -Force -Path $destDir | Out-Null
    
    Write-Host "Downloading $($item.Name)..."
    try {
        Invoke-WebRequest -Uri $item.Url -OutFile $zipPath -UserAgent "Mozilla/5.0"
    } catch {
        Write-Host "Download failed for $($item.Name): $_"
        continue
    }

    # Check size
    if ((Get-Item $zipPath).Length -lt 1000) {
        Write-Host "File too small (likely 404): $($item.Name)"
        continue
    }

    Write-Host "Unzipping $($item.Name)..."
    Expand-Archive -Path $zipPath -DestinationPath $destDir -Force

    # Find and rename files
    $files = Get-ChildItem -Path $destDir -Recurse -File

    foreach ($file in $files) {
        # PolyHaven patterns
        if ($file.Name -match "_diff_.*\.jpg") { Move-Item $file.FullName "$destDir\color.jpg" -Force }
        elseif ($file.Name -match "_nor_.*\.jpg") { Move-Item $file.FullName "$destDir\normal.jpg" -Force }
        elseif ($file.Name -match "_rough_.*\.jpg") { Move-Item $file.FullName "$destDir\roughness.jpg" -Force }
        elseif ($file.Name -match "_ao_.*\.jpg") { Move-Item $file.FullName "$destDir\ao.jpg" -Force }
        
        # AmbientCG patterns
        if ($file.Name -match "_Color\.jpg") { Move-Item $file.FullName "$destDir\color.jpg" -Force }
        elseif ($file.Name -match "_NormalGL\.jpg") { Move-Item $file.FullName "$destDir\normal.jpg" -Force }
        elseif ($file.Name -match "_Roughness\.jpg") { Move-Item $file.FullName "$destDir\roughness.jpg" -Force }
        elseif ($file.Name -match "_AmbientOcclusion\.jpg") { Move-Item $file.FullName "$destDir\ao.jpg" -Force }
    }

    Write-Host "Done $($item.Name)"
}

# Cleanup zips
Remove-Item "d:\lundev\public\textures\*.zip" -Force
