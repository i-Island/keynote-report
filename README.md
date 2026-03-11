# Keynote Report Generator

**Automated Research & Presentation Generation Tool**

## Overview

Keynote Report is a powerful automated research and presentation generation skill that provides:

- 🔍 **Intelligent Search**: Automatically gathers current status, hot topics, trends, and bottlenecks from authoritative sources (McKinsey, Gartner, Stanford, IDC, etc.)
- 📝 **Report Generation**: Organizes search results into professional, structured Markdown reports
- 📊 **PPT Creation**: Automatically generates ~15-page professional presentations from report content
- 🎨 **Smart Color Schemes**: Automatically selects appropriate color schemes based on topic keywords

## Key Features

### 1. Priority Data Sources

The system searches in the following priority order:

1. **McKinsey** - Global top-tier management consulting
2. **Gartner** - IT research and advisory
3. **Stanford University** - Authoritative university reports
4. **IDC, Deloitte, PwC** - Industry analysis firms
5. **Academic Sources** - arXiv, IEEE, ACM, etc.

### 2. Structured Report Content

Each report includes four core sections:

- **Current Development Status**: Key data, market performance, adoption statistics
- **Short-term Hot Applications**: Real-world application cases organized by industry
- **5-Year Core Trends**: Development forecasts for 2025-2030
- **Major Development Bottlenecks**: Analysis of technical, data, talent, and governance challenges

### 3. Intelligent Color Schemes

Automatically selects colors based on topic:

| Topic Type | Color Scheme | Best For |
|------------|-------------|-----------|
| Tech/AI/Artificial Intelligence | Blue Technology | Tech conferences, product launches |
| Energy/Green/Renewable | Green Sustainability | Environmental themes, sustainability |
| Finance/Economics | Red-Gold Professional | Financial reports, investment presentations |
| Health/Medical | Cyan-Blue Trust | Medical reports, health topics |
| Other Topics | Professional Blue | General scenarios, business reports |

## Usage

### Trigger Methods

Use any of the following in conversation:

```
"Help me research [topic] and make a PPT"
"Generate [topic] report and presentation"
"Create [topic] domain Keynote report"
"Research [topic] status and trends"
```

### Example Scenarios

#### Scenario 1: Technology Research
**User Input**:
> Help me research quantum computing status and trends, make a PPT

**System Execution**:
1. Search quantum computing authoritative reports
2. Generate `Quantum Computing Development Status & Outlook.md`
3. Generate `Quantum Computing Development Status & Outlook.pptx` (blue technology color scheme)
4. Save to user desktop

#### Scenario 2: Industry Analysis
**User Input**:
> Generate new energy vehicle industry research report and presentation

**System Execution**:
1. Search NEV industry reports
2. Generate `New Energy Vehicle Development Status & Outlook.md`
3. Generate `New Energy Vehicle Development Status & Outlook.pptx` (green sustainability color scheme)
4. Save to user desktop

#### Scenario 3: Business Presentation
**User Input**:
> Create blockchain technology business analysis Keynote

**System Execution**:
1. Search blockchain business application reports
2. Generate `Blockchain Development Status & Outlook.md`
3. Generate `Blockchain Development Status & Outlook.pptx` (professional color scheme)
4. Save to user desktop

## Workflow

```
Input Topic
    ↓
Web Search (Authoritative Data Sources)
    ↓
Organize & Generate Markdown Report
    ↓
Parse Report Content
    ↓
Automatic Color Scheme Selection
    ↓
Generate PPT Presentation
    ↓
Save to User Desktop
    ↓
Completion Confirmation
```

## Output Files

### Markdown Report
- **Filename**: `[Topic] Development Status & Outlook.md`
- **Location**: Workspace directory
- **Format**: Standard Markdown, compatible with all Markdown editors
- **Content**: Table of contents, 4 core sections, data citations

### PPT Presentation
- **Filename**: `[Topic] Development Status & Outlook.pptx`
- **Location**: User desktop (`C:/Users/[Username]/Desktop/`)
- **Page Count**: ~15 pages
- **Format**: PowerPoint (.pptx), compatible with PowerPoint 2010+
- **Features**: Professional design, smart color scheme, clear layout

## Technical Requirements

- Node.js 14.0 or higher
- npm package manager
- pptxgenjs (auto-installed on first use)
- Internet connection (for web search)

## Skill Structure

```
Keynote_Report/
├── SKILL.md                      # Main skill document (complete workflow)
├── README.md                     # Feature documentation
├── plugin.json                   # Skill metadata configuration
├── README_zh.md                  # Chinese documentation
├── scripts/                      # Scripts directory
│   ├── generate_report_ppt.js  # PPT generation main script
│   └── node_modules/            # Dependency packages (auto-installed)
├── references/                   # Reference materials (reserved)
└── assets/                      # Asset files (reserved)
```

## Version History

### v1.0.0 (2026-03-11)
- ✨ Initial release
- ✨ Support automated research on any topic
- ✨ Integration with authoritative data sources
- ✨ Markdown report generation
- ✨ PPT automatic generation
- ✨ Smart color scheme selection
- ✨ Multi-language support (Chinese, English)

## Contribution & Feedback

### Improvement Suggestions
We welcome improvement suggestions, including:
- Adding new authoritative data sources
- Optimizing search strategies
- Improving color schemes
- Enhancing PPT templates
- Improving report structure

### Bug Reports
If you encounter issues, please provide:
- Topic used
- Expected output
- Actual results
- Error messages

## License

MIT License - See LICENSE file for details

---

**Created by**: WorkBuddy AI  
**Version**: 1.0.0  
**Updated**: March 11, 2026
