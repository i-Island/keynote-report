# CodeBuddy Skill 上架指南

## Skill 信息

**Skill 名称**：Keynote Report Generator  
**版本**：1.0.0  
**类型**：Research & Presentation Automation  
**语言**：中文/英文双语支持  

## Skill 描述

Keynote Report 是一个强大的自动化研究和报告生成 Skill，能够：

### 核心功能
1. **智能搜索**：从权威来源（麦肯锡、Gartner、Stanford、IDC等）自动搜集主题的现状、热点、趋势和发展瓶颈
2. **报告生成**：将搜索结果整理成结构清晰的专业 Markdown 报告
3. **PPT制作**：根据报告内容自动生成约15页的专业演示文稿
4. **智能配色**：根据主题关键词自动选择合适的配色方案（科技蓝、绿色、红金、青色等）

### 支持主题
- ✅ 技术/人工智能
- ✅ 能源/新能源
- ✅ 金融/经济
- ✅ 健康/医疗
- ✅ 任何其他主题

### 权威数据源
- McKinsey（麦肯锡）
- Gartner
- Stanford AI Index
- IDC
- Deloitte
- PwC
- arXiv, IEEE, ACM 等学术资源

## 文件结构

```
Keynote_Report/
├── SKILL.md                      # Skill 主文档（完整工作流程说明）
├── plugin.json                   # Skill 元数据配置（必需）
├── LICENSE                        # MIT 开源许可证
├── README.md                     # 英文功能说明
├── README_zh.md                  # 中文功能说明
├── scripts/                      # 脚本目录
│   ├── generate_report_ppt.js  # PPT 生成主脚本
│   └── package.json          # npm 依赖配置
├── references/                   # 参考资料（预留目录）
└── assets/                      # 资源文件（预留目录）
```

## 上架步骤

### 步骤 1：准备提交包

将 Skill 目录打包为 ZIP 文件：

```bash
# Windows PowerShell
Compress-Archive -Path Keynote_Report -DestinationPath Keynote_Report-Skill-v1.0.0.zip

# Linux/macOS
zip -r Keynote_Report-Skill-v1.0.0.zip Keynote_Report/
```

### 步骤 2：创建 PR 到 CodeBuddy 插件市场

1. **Fork 仓库**（如果需要）
   - 访问：`https://github.com/yourusername/keynote-report`
   - 点击 Fork 按钮

2. **Clone 仓库**
   ```bash
   git clone https://github.com/yourusername/keynote-report.git
   cd keynote-report
   ```

3. **添加 Skill 文件**
   - 将完整的 `Keynote_Report` 目录放入仓库
   - 确保所有必需文件都存在

4. **提交更改**
   ```bash
   git add .
   git commit -m "Add Keynote Report Generator Skill v1.0.0"
   git push origin main
   ```

5. **创建 Pull Request**
   - 访问 CodeBuddy 官方插件市场仓库
   - 创建 Pull Request
   - 填写 PR 描述模板（见下方）

### 步骤 3：PR 描述模板

```markdown
## Skill 提交：Keynote Report Generator

### 基本信息
- **Skill 名称**：keynote-report
- **显示名称**：Keynote Report Generator
- **版本**：1.0.0
- **类型**：Research & Presentation Automation
- **作者**：WorkBuddy AI
- **许可证**：MIT

### 功能描述
Keynote Report 是一个强大的自动化研究和报告生成 Skill，支持任意主题的：

#### 主要特性
1. **权威数据源搜索**：优先使用 McKinsey、Gartner、Stanford 等权威报告
2. **结构化报告生成**：自动生成包含现状、应用、趋势、瓶颈的 Markdown 报告
3. **PPT 自动制作**：根据报告生成约15页专业演示文稿
4. **智能配色方案**：根据主题自动选择科技蓝、绿色、红金等配色
5. **双语支持**：完整支持中文和英文界面

#### 使用示例
```
"帮我研究人工智能并制作PPT"
"生成新能源的报告和演示文稿"
"制作云计算领域的Keynote报告"
"研究量子计算的现状和趋势"
```

#### 输出格式
- Markdown 报告：`[主题]发展现状与展望.md`
- PPT 演示：`[主题]发展现状与展望.pptx`（约15页）
- PPT 位置：自动保存到用户桌面

### 技术依赖
- Node.js >= 14.0
- npm package manager
- pptxgenjs（自动安装）
- 互联网连接（用于网络搜索）

### 测试验证
- ✅ Markdown 报告包含所有必需部分
- ✅ PPT 生成成功（15页左右）
- ✅ 配色方案正确应用
- ✅ 文件保存到正确位置

### 文件清单
- [x] SKILL.md（主文档）
- [x] plugin.json（元数据）
- [x] LICENSE（MIT License）
- [x] README.md（英文文档）
- [x] README_zh.md（中文文档）
- [x] scripts/generate_report_ppt.js（PPT 生成脚本）
- [x] scripts/package.json（依赖配置）

### 兼容性
- CodeBuddy IDE 版本：>= 1.0.0
- 操作系统：Windows, macOS, Linux
- 支持语言：中文（zh-CN）、英文（en-US）

### 额外说明
此 Skill 使用以下技术栈：
- Node.js + pptxgenjs（PPT 生成）
- WorkBuddy Web Search API（数据搜集）
- 自动化工作流设计

请审核并合并此 Skill 到官方插件市场。
```

## 替代方案：直接提交

如果没有 GitHub 仓库或想直接提交：

### 方案 A：本地提交

1. 将 `Keynote_Report` 目录复制到 CodeBuddy 的 skills 目录：
   ```
   复制到：C:\Users\Huang\.workbuddy\plugins\marketplaces\codebuddy-plugins-official\external_plugins\Keynote_Report
   ```

2. 重启 CodeBuddy IDE
3. Skill 将自动加载

### 方案 B：社区分享

1. 将 `Keynote_Report-Skill-v1.0.0.zip` 上传到：
   - GitHub Releases
   - 其他文件分享平台（如语雀、CSDN 等）
2. 在 CodeBuddy 社区分享下载链接

## 验证清单

提交前请确认：

- [ ] SKILL.md 格式正确，包含完整的 YAML frontmatter
- [ ] plugin.json 包含所有必需字段（name, version, description等）
- [ ] README.md 提供清晰的使用说明
- [ ] LICENSE 文件存在且有效
- [ ] 所有脚本都可以正常执行
- [ ] 依赖项（pptxgenjs）可以正常安装
- [ ] Skill 在不同主题下测试通过
- [ ] PPT 生成功能正常工作
- [ ] 输出文件格式正确

## 版本更新

### v1.0.0 (2026-03-11)
- ✨ 初始版本发布
- ✅ 支持任意主题的自动化研究
- ✅ 集成权威数据源
- ✅ Markdown 报告生成
- ✅ PPT 自动生成
- ✅ 智能配色方案
- ✅ 中英双语支持

## 联系方式

- **Issues**：在 Skill 的 GitHub 仓库提交 Issue
- **Feature Requests**：通过 Issue 或 PR 贡献代码
- **Email**：your.email@example.com（可选）

---

**文档版本**：1.0.0  
**最后更新**：2026年3月11日
