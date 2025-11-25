@echo off
REM do.bat - 自动化Git工作流程脚本
REM 用法: do.bat "CN_STRING"
REM 示例: do.bat "CN_2860245352454452:5747c45cb81f98811856cff2e2f53498_69246b58e2e451319956f236.69246befe2e451319956f23d.69246bef68caa7b9d82f434b:Trae_CN.T(2025/11/24_22:30:07)"

setlocal enabledelayedexpansion

if "%~1"=="" (
    echo Error: Please provide CN_STRING as parameter
    echo Usage: %~nx0 "CN_STRING"
    exit /b 1
)

set CN_STRING=%~1

echo ========================================
echo Starting automated Git workflow
echo ========================================

REM 1. Pull all remote branch information
echo [1/5] Pulling all remote branch information...
git fetch --all
if %ERRORLEVEL% neq 0 (
    echo Error: Failed to fetch remote branch information
    exit /b 1
)

REM 2. Get the latest t branch number
echo [2/5] Finding the latest t branch...
for /f "tokens=*" %%i in ('git branch -a ^| findstr "remotes/origin/t"') do set latestBranch=%%i

if "%latestBranch%"=="" (
    echo Warning: No t-prefixed remote branch found, starting from t01
    set nextNum=1
) else (
    REM Extract branch number
    for /f "tokens=*" %%j in ('echo %latestBranch% ^| sed "s/.*t//"') do set latestNum=%%j
    REM Handle case where sed is not available
    if "!latestNum!"=="" (
        for /f "tokens=2 delims=t" %%k in ("!latestBranch!") do set latestNum=%%k
    )
    set /a nextNum=!latestNum!+1
)

REM 3. Create new branch
set nextBranch=t!nextNum!
echo [3/5] Creating new branch: !nextBranch!
git checkout -b !nextBranch!
if %ERRORLEVEL% neq 0 (
    echo Error: Failed to create new branch !nextBranch!
    exit /b 1
)

REM 4. Add and commit all changes
echo [4/5] Adding and committing all changes...
git add -A
if %ERRORLEVEL% neq 0 (
    echo Error: Failed to add files
    exit /b 1
)

git commit -m "%CN_STRING%"
if %ERRORLEVEL% neq 0 (
    echo Warning: No files to commit, but continuing workflow...
)

REM 5. Push to remote
echo [5/5] Pushing branch to remote repository...
git push origin !nextBranch!
if %ERRORLEVEL% neq 0 (
    echo Error: Failed to push branch to remote repository
    exit /b 1
)

REM 6. Create PR
echo Creating Pull Request...
gh pr create --title "%CN_STRING%" --body "Changes for branch !nextBranch!" --base master --head !nextBranch!
if %ERRORLEVEL% neq 0 (
    echo Warning: Failed to create PR automatically, please create manually
    echo You can visit the following URL to create PR manually:
    echo https://github.com/stevenwang1910/AdminLTE/pull/new/!nextBranch!
) else (
    echo Pull Request created successfully!
)

echo ========================================
echo Workflow completed!
echo Branch name: !nextBranch!
echo ========================================

endlocal