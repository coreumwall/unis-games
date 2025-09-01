@echo off
echo =========================================================
echo     Cosmic Racers - Complete Deployment Pipeline
echo     Blender → Unity → Build → Deploy
echo =========================================================
echo.

:MENU
echo Select deployment stage:
echo.
echo [1] Run Blender Asset Creation
echo [2] Setup Unity Project
echo [3] Build for WebGL
echo [4] Build for Windows
echo [5] Deploy to Unis.games
echo [6] Full Pipeline (All Steps)
echo [X] Exit
echo.
set /p choice="Enter your choice: "

if "%choice%"=="1" goto BLENDER
if "%choice%"=="2" goto UNITY_SETUP
if "%choice%"=="3" goto BUILD_WEBGL
if "%choice%"=="4" goto BUILD_WINDOWS
if "%choice%"=="5" goto DEPLOY
if "%choice%"=="6" goto FULL_PIPELINE
if /i "%choice%"=="X" goto END

:BLENDER
echo.
echo ==========================================
echo STAGE 1: Creating Assets in Blender
echo ==========================================
echo.
echo 1. Open Blender
echo 2. Run script: File ^> Open ^> blender_scripts\create_kart.py
echo 3. Execute in Blender's Text Editor
echo 4. Export as FBX to unity_assets folder
echo.
echo When complete, models will be in:
echo   C:\Users\maiso\Projects\Unis.games\unity_assets\
echo.
pause
goto MENU

:UNITY_SETUP
echo.
echo ==========================================
echo STAGE 2: Unity Project Setup
echo ==========================================
echo.
echo 1. Open Unity Hub
echo 2. Create new 3D (URP) project: "CosmicRacers"
echo 3. Import package: Window ^> Package Manager
echo    - Add git URL: https://github.com/CoplayDev/unity-mcp.git?path=/UnityMcpBridge
echo 4. Import FBX models from unity_assets folder
echo 5. Copy CosmicRacersSetup.cs to Assets/Scripts/
echo 6. Create scene hierarchy as per documentation
echo.
pause
goto MENU

:BUILD_WEBGL
echo.
echo ==========================================
echo STAGE 3: Building for WebGL
echo ==========================================
echo.
echo Unity Build Steps:
echo 1. File ^> Build Settings
echo 2. Switch Platform to WebGL
echo 3. Player Settings:
echo    - Product Name: Cosmic Racers
echo    - WebGL Template: Progressive
echo    - Memory Size: 512MB
echo 4. Build to: builds\WebGL\
echo.
echo Build output: C:\Users\maiso\Projects\Unis.games\builds\WebGL\
echo.
pause
goto MENU

:BUILD_WINDOWS
echo.
echo ==========================================
echo STAGE 4: Building for Windows
echo ==========================================
echo.
echo Unity Build Steps:
echo 1. File ^> Build Settings
echo 2. Switch Platform to PC, Mac ^& Linux Standalone
echo 3. Target Platform: Windows
echo 4. Architecture: x86_64
echo 5. Build to: builds\Windows\
echo.
echo Build output: C:\Users\maiso\Projects\Unis.games\builds\Windows\
echo.
pause
goto MENU

:DEPLOY
echo.
echo ==========================================
echo STAGE 5: Deploying to Unis.games
echo ==========================================
echo.
echo Deployment steps:
echo.
echo 1. Copy WebGL build to Next.js public folder:
xcopy /E /I /Y "builds\WebGL\*" "coreum-integration\workshops\Boostrap_WebApp_Development\public\games\cosmic-racers\"
echo.
echo 2. Update Next.js router to include game page
echo 3. Test locally: npm run dev
echo 4. Deploy to Vercel: vercel --prod
echo.
pause
goto MENU

:FULL_PIPELINE
echo.
echo ==========================================
echo RUNNING FULL PIPELINE
echo ==========================================
echo.
echo This will guide you through all stages:
echo 1. Blender asset creation
echo 2. Unity project setup
echo 3. WebGL build
echo 4. Windows build
echo 5. Deployment
echo.
echo Starting pipeline...
echo.
pause
goto BLENDER

:END
echo.
echo =========================================================
echo     Cosmic Racers Deployment Complete!
echo     Game available at: https://unis.games/cosmic-racers
echo =========================================================
pause
exit