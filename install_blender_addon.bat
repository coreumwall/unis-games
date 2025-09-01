@echo off
echo ============================================
echo    Blender MCP Addon Installation Helper
echo ============================================
echo.
echo This script will help you install the Blender MCP addon.
echo.
echo STEP 1: Locating addon.py file...
echo Found at: C:\Users\maiso\Projects\Unis.games\blender-mcp\addon.py
echo.
echo STEP 2: Please follow these steps in Blender:
echo.
echo   1. Open Blender
echo   2. Go to Edit ^> Preferences ^> Add-ons
echo   3. Click "Install..." button
echo   4. Navigate to: C:\Users\maiso\Projects\Unis.games\blender-mcp\
echo   5. Select the "addon.py" file
echo   6. Click "Install Add-on"
echo   7. Search for "Blender MCP" in the addon list
echo   8. Check the box next to "Interface: Blender MCP" to enable it
echo.
echo STEP 3: The addon will appear in:
echo   View3D ^> Sidebar ^> BlenderMCP tab
echo   (Press N in the 3D viewport to toggle the sidebar)
echo.
echo ============================================
echo Addon Details:
echo   Name: Blender MCP
echo   Version: 1.2
echo   Location: View3D Sidebar
echo   Description: Connect Blender to Claude via MCP
echo ============================================
echo.
echo Would you like to copy addon.py to your Desktop for easier access? (Y/N)
set /p choice=
if /i "%choice%"=="Y" (
    copy "C:\Users\maiso\Projects\Unis.games\blender-mcp\addon.py" "%USERPROFILE%\Desktop\blender_mcp_addon.py"
    echo Addon copied to Desktop as "blender_mcp_addon.py"
)
echo.
pause