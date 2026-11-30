# AGENTS.md — 岭南数字论坛 / 专委会官网项目规则

## 1. 项目定位
- **GitHub 仓库**：`CHRISQIAO2024/lingnan-digital-forum`（`main` 分支）
- **Cloudflare Pages 项目**：`lingnanforum`（线上域名 `https://lingnanforum.pages.dev`）
- **标准作业流程**：更新问卷案例或专题发布时，遵循已安装技能 `wjx-workshop-pipeline`。

## 2. 内容与合规红线
1. **严格脱敏**：公开官网与 GitHub 仓库中严禁出现真实姓名、手机号、微信号、具体企业/机构全称；练习材料须 100% 虚构化。
2. **基线保护**：修改代码前先核对本地未提交改动并对齐远端基线，绝不覆盖历史提交。

## 3. 长期部署授权（本项目免重复确认）
- 用户已明确授权：当要求部署或发布本项目时，可直接使用本机已登录的 Git 与 Cloudflare 凭证执行全流程，**无需再次向用户确认登录或发布授权**：
  1. 提交并推送至 `CHRISQIAO2024/lingnan-digital-forum`（`main` 分支）
  2. 发布至 Cloudflare Pages 项目 `lingnanforum`（`npx wrangler pages deploy . --project-name=lingnanforum --branch=main`）
  3. 执行去缓存线上验真。
- **边界**：若涉及跨项目新仓库、修改账号权限/登录设置或删除重要文件/资源，仍须提前获得用户明确确认。本文件不记录任何密码、Token、邮箱或敏感凭证。
