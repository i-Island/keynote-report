---
name: Keynote_Report
description: This skill should be used when the user requests automated research on a specific topic (e.g., "人工智能", "新能源", "云计算") followed by generating a structured Markdown report and a professional presentation (PPT). It automates the process of researching authoritative sources (McKinsey, Gartner, Stanford, etc.), synthesizing findings on current status, hot topics, trends, and bottlenecks, and converting the report into a slide deck saved to the user's desktop.
---

# Keynote Report Generator

This skill automates the creation of comprehensive research reports and professional presentations on any given topic.

## When to Use This Skill

Trigger this skill when the user asks for:
- Research on a specific topic with a focus on current status, hot applications, future trends, and development bottlenecks
- Generation of a report and corresponding PPT presentation
- Automated information gathering on industry or technology topics
- Topic-based keynote or presentation preparation

Examples:
- "帮我研究人工智能的现状和趋势，并制作PPT"
- "生成一份关于新能源的研究报告和演示文稿"
- "制作云计算领域的Keynote报告"

## Workflow

### Phase 1: Research and Information Gathering

When triggered, perform comprehensive web searches to gather authoritative data:

**Primary Sources (Priority Order)**:
1. **McKinsey reports** - Search for "McKinsey [topic] report 2024 2025"
2. **Gartner insights** - Search for "Gartner [topic] trends 2024 2025"
3. **Stanford University reports** - Search for "Stanford [topic] index report"
4. **Industry analyst firms** - IDC, Deloitte, PwC
5. **Academic papers** - arXiv, IEEE, ACM

**Required Research Areas**:
1. **Current Status (现状)** - Latest developments, adoption rates, market size
2. **Hot Applications (热点应用)** - Short-term popular use cases and applications
3. **Future Trends (未来趋势)** - Projections for next 5 years (2025-2030)
4. **Development Bottlenecks (发展瓶颈)** - Key challenges, limitations, obstacles

**Search Strategy**:
- Use parallel searches for efficiency
- Combine English and Chinese queries for comprehensive coverage
- Prioritize recent data (2024-2025)
- Focus on quantitative metrics (percentages, dollar amounts, growth rates)

### Phase 2: Markdown Report Generation

After gathering information, create a structured Markdown document with the following sections:

**Document Structure**:
```markdown
# [Topic]发展现状与展望

**编制时间**：[Current Date]
**数据来源**：McKinsey、Gartner、Stanford等权威机构

---

## 目录

1. [最新发展现状](#1-最新发展现状)
2. [短期热门应用](#2-短期热门应用)
3. [未来5年核心趋势](#3-未来5年核心趋势)
4. [主要发展瓶颈](#4-主要发展瓶颈)

---

## 1. 最新发展现状

[Content with key statistics and data]

## 2. 短期热门应用

[Content organized by application categories]

## 3. 未来5年核心趋势

[Content covering 2025-2030 projections]

## 4. 主要发展瓶颈

[Content on challenges and limitations]

---

**说明**：本报告基于公开权威数据整理。
```

**Content Requirements**:
- Include specific numbers and data points
- Cite sources where possible
- Use clear, concise language
- Structure with headings and subheadings
- Maintain professional tone

**Save Location**: `[workspace]/[Topic]发展现状与展望.md`

### Phase 3: PPT Generation

Using the generated Markdown report, create a professional PPT presentation:

**Configuration**:
- Target: 15 pages (approximately)
- Output location: User's desktop (`C:/Users/[Username]/Desktop/[Topic]发展现状与展望.pptx`)
- Style: Professional and clean, adapted to topic theme

**Color Scheme Selection**:
The PPT generation script automatically selects colors based on topic keywords:
- **Tech/AI themes**: Blue technology scheme (`#1E3A8A`, `#3B82F6`, `#06B6D4`)
- **Energy/Green themes**: Green sustainability scheme (`#166534`, `#22C55E`, `#84CC16`)
- **Finance themes**: Red/gold professional scheme (`#B91C1C`, `#DC2626`, `#F59E0B`)
- **Health/Medical themes**: Blue/cyan trust scheme (`#0891B2`, `#0EA5E9`, `#38BDF8`)
- **Default**: Professional blue scheme

**Using the Script**:

To generate PPT from the Markdown report:

```bash
# Ensure pptxgenjs is installed
npm install pptxgenjs

# Run the generation script
node scripts/generate_report_ppt.js <markdown-file> <output-file>

# Example
node scripts/generate_report_ppt.js "AI发展现状与展望.md" "AI发展现状与展望.pptx"
```

**Slide Structure**:
1. Title slide with topic and date
2. Table of contents
3-4. Current status (with key statistics)
5-7. Hot applications (organized by category)
8-10. Future trends (5-year projections)
11-13. Development bottlenecks (by category)
14. Summary and outlook
15. Conclusion slide with data sources

**Each slide must contain**:
- Clear title
- Key data points (numbers, percentages)
- 1-2 sentence conclusion or takeaway
- Appropriate color scheme based on topic

### Phase 4: File Management

After generating both documents:
1. Verify Markdown report contains all required sections
2. Verify PPT was generated successfully (check file exists)
3. Move PPT to user's desktop
4. Confirm completion to user

## Bundled Resources

### Scripts

**`scripts/generate_report_ppt.js`**
- Purpose: Convert Markdown report to PPT presentation
- Features:
  - Automatic color scheme selection based on topic
  - Structured slide generation
  - Support for multiple content sections
  - Professional formatting
- Usage: `node scripts/generate_report_ppt.js <markdown-file> <output-file>`

### References

No additional reference files required. The workflow relies on real-time web searches for authoritative sources.

## Error Handling

If any step fails:
1. **Web search fails**: Try alternative queries or different sources
2. **Markdown generation incomplete**: Review gathered information and supplement with additional searches
3. **PPT generation fails**: Check for pptxgenjs installation, verify file paths
4. **File save fails**: Check disk permissions and available space

## Quality Assurance

Before declaring completion, verify:
- [ ] Markdown report has all 4 main sections (status, applications, trends, bottlenecks)
- [ ] Report includes data from at least 2 authoritative sources
- [ ] PPT contains approximately 15 slides
- [ ] PPT file exists on user's desktop
- [ ] All slides are readable and properly formatted

## Customization

**To adapt for specific domains**:
1. Modify color schemes in `getDefaultColors()` function
2. Adjust slide count or structure in content generation logic
3. Add topic-specific search sources to research phase
4. Customize document templates for industry-specific terminology
