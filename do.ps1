# do.ps1 - 自动化Git工作流程脚本
# 用法: .\do.ps1 "CN_STRING"
# 示例: .\do.ps1 "CN_2860245352454452:5747c45cb81f98811856cff2e2f53498_69246b58e2e451319956f236.69246befe2e451319956f23d.69246bef68caa7b9d82f434b:Trae_CN.T(2025/11/24_22:30:07)"

param(
    [Parameter(Mandatory=$true)]
    [string]$CN_STRING
)

Write-Host "========================================" -ForegroundColor Green
Write-Host "开始自动化Git工作流程" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

# 1. 拉取所有远程分支信息
Write-Host "[1/5] 拉取所有远程分支信息..." -ForegroundColor Yellow
git fetch --all
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误: 无法拉取远程分支信息" -ForegroundColor Red
    exit 1
}

# 2. 获取最新的t分支编号
Write-Host "[2/5] 查找最新的t分支..." -ForegroundColor Yellow
$branches = git branch -a | Select-String "remotes/origin/t" | Sort-Object
$latestBranch = $branches | Select-Object -Last 1

if ($null -eq $latestBranch) {
    Write-Host "警告: 未找到t开头的远程分支，将从t01开始" -ForegroundColor Yellow
    $nextNum = 1
} else {
    # 提取分支编号
    $latestNum = [int]($latestBranch -replace '.*t', '')
    $nextNum = $latestNum + 1
}

# 3. 创建新分支
$nextBranch = "t$nextNum"
Write-Host "[3/5] 创建新分支: $nextBranch" -ForegroundColor Yellow
git checkout -b $nextBranch
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误: 无法创建新分支 $nextBranch" -ForegroundColor Red
    exit 1
}

# 4. 添加并提交所有更改
Write-Host "[4/5] 添加并提交所有更改..." -ForegroundColor Yellow
git add -A
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误: 无法添加文件" -ForegroundColor Red
    exit 1
}

git commit -m $CN_STRING
if ($LASTEXITCODE -ne 0) {
    Write-Host "警告: 没有文件需要提交，但继续流程..." -ForegroundColor Yellow
}

# 5. 推送到远程
Write-Host "[5/5] 推送分支到远程仓库..." -ForegroundColor Yellow
git push origin $nextBranch
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误: 无法推送分支到远程仓库" -ForegroundColor Red
    exit 1
}

# 6. 创建PR
Write-Host "创建Pull Request..." -ForegroundColor Yellow
gh pr create --title $CN_STRING --body "分支$nextBranch的更改" --base master --head $nextBranch
if ($LASTEXITCODE -ne 0) {
    Write-Host "警告: 无法自动创建PR，请手动创建" -ForegroundColor Red
    Write-Host "可以访问以下URL手动创建PR:" -ForegroundColor Yellow
    Write-Host "https://github.com/stevenwang1910/AdminLTE/pull/new/$nextBranch" -ForegroundColor Cyan
} else {
    Write-Host "Pull Request已成功创建!" -ForegroundColor Green
}

Write-Host "========================================" -ForegroundColor Green
Write-Host "工作流程完成!" -ForegroundColor Green
Write-Host "分支名称: $nextBranch" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
