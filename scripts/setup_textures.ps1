
# Define texture mappings
$textures = @(
    @{ Name = "leather"; Zip = "d:\lundev\public\textures\leather.zip"; Prefix = "Leather008_2K" },
    @{ Name = "wood"; Zip = "d:\lundev\public\textures\wood.zip"; Prefix = "Wood062_2K" },
    @{ Name = "velvet"; Zip = "d:\lundev\public\textures\velvet.zip"; Prefix = "Fabric019_2K" }
)

foreach ($tex in $textures) {
    $dir = "d:\lundev\public\textures\$($tex.Name)"
    
    # Ensure directory exists (force to clear if needed or valid)
    if (!(Test-Path -Path $dir)) {
        New-Item -ItemType Directory -Force -Path $dir
    }

    # Unzip
    Expand-Archive -Path $tex.Zip -DestinationPath $dir -Force

    # Rename files
    Move-Item -Path "$dir\$($tex.Prefix)_Color.jpg" -Destination "$dir\color.jpg" -Force
    Move-Item -Path "$dir\$($tex.Prefix)_NormalGL.jpg" -Destination "$dir\normal.jpg" -Force
    Move-Item -Path "$dir\$($tex.Prefix)_Roughness.jpg" -Destination "$dir\roughness.jpg" -Force
    Move-Item -Path "$dir\$($tex.Prefix)_AmbientOcclusion.jpg" -Destination "$dir\ao.jpg" -Force
    
    # Clean up other files
    Get-ChildItem -Path $dir -Filter "*_*" | Remove-Item -Force
}

# Remove zips
Remove-Item "d:\lundev\public\textures\*.zip" -Force
