import subprocess
import re
import sys

# 获取 PR Title 和 commit 信息
if len(sys.argv) < 2:
    print("请提供 PR Title，例如: python auto.py \"CN 测试标题\"")
    sys.exit(1)
pr_title = sys.argv[1]
commit_msg = sys.argv[2] if len(sys.argv) > 2 else "add feature"

def run(cmd, check=True):
    """执行命令，返回 stdout"""
    print(f"> {cmd}")
    p = subprocess.Popen(cmd, shell=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    out_bytes, err_bytes = p.communicate()
    try:
        out = out_bytes.decode("utf-8").strip()
    except UnicodeDecodeError:
        out = out_bytes.decode("cp1252", errors="replace").strip()
    err = err_bytes.decode("utf-8", errors="replace").strip()
    if check and p.returncode != 0:
        print(f"命令失败，返回码 {p.returncode}，错误信息:\n{err}")
        raise RuntimeError(f"Command failed: {cmd}")
    return out

def has_changes():
    """检查是否有任何改动（暂存或未暂存）"""
    status = run("git status --porcelain", check=False)
    return bool(status)

def detect_base_branch():
    """自动检测 main 或 master"""
    branches = run("git branch -a")
    if "main" in branches:
        return "main"
    elif "master" in branches:
        return "master"
    else:
        raise RuntimeError("未检测到 main 或 master 分支")

def get_next_t_branch():
    run("git fetch")
    branches = run("git branch -av")
    t_branches = re.findall(r"t(\d{2})", branches)
    numbers = [int(num) for num in t_branches] if t_branches else []
    next_num = max(numbers) + 1 if numbers else 1
    if next_num > 99:
        raise ValueError("t 分支编号超过 t99，无法创建新分支")
    new_branch = f"t{next_num:02d}"
    print(f"最新 t 分支编号: {numbers[-1] if numbers else 'None'}, 将创建新的 t 分支: {new_branch}")
    return new_branch

def get_pr_link(branch_name):
    """获取最新创建的 PR 链接"""
    try:
        out = run(f'gh pr view {branch_name} --json url -q ".url"', check=False)
        if out:
            return out
    except:
        return None

def main():
    print("开始执行自动化流程…")

    new_branch = get_next_t_branch()
    base_branch = detect_base_branch()
    print(f"检测到基础分支: {base_branch}")

    try:
        # 自动暂存所有改动（包括未暂存和新文件）
        if has_changes():
            print("检测到本地改动，自动暂存所有修改…")
            run("git add -A")
        else:
            print("没有检测到本地改动。")

        # 切换到基础分支
        run(f"git checkout {base_branch}")

        # 创建或切换新分支
        branches_list = run("git branch", check=False)
        if new_branch in branches_list:
            run(f"git checkout {new_branch}")
            print(f"分支 {new_branch} 已存在，直接切换。")
        else:
            run(f"git checkout -b {new_branch}")
            print(f"创建新分支 {new_branch} 成功。")

        # 提交所有更改（已经暂存过了）
        if has_changes():
            run(f'git commit -m "{commit_msg}"')
            print(f"已提交更改: {commit_msg}")
            run(f"git push origin {new_branch}")
            print(f"分支 {new_branch} 已推送到远程。")
        else:
            print("没有检测到新的改动，跳过 commit 和 push。")

        # 创建 PR
        try:
            run(f'gh pr create --base {base_branch} --head {new_branch} --title "{pr_title}" --body "{commit_msg}"')
            pr_url = get_pr_link(new_branch)
            if pr_url:
                print(f"PR 创建成功: {pr_url}")
            else:
                print("PR 创建成功，但无法获取链接")
        except RuntimeError:
            print("PR 创建失败，可能原因: 无新提交或 PR 已存在，已跳过。")

    finally:
        # 自动切回基础分支
        try:
            run(f"git checkout {base_branch}")
            print(f"已切换回基础分支 {base_branch}")
        except RuntimeError:
            print(f"自动切换回 {base_branch} 失败，请手动切换")

if __name__ == "__main__":
    main()
