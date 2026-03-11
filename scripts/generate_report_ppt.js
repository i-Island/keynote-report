const PptxGenJS = require("pptxgenjs");

/**
 * Generate PPT from report content
 * @param {Object} params - Parameters for PPT generation
 * @param {string} params.title - Main title of the presentation
 * @param {string} params.subtitle - Subtitle
 * @param {Array} params.sections - Array of sections with title and content
 * @param {Object} params.colors - Color scheme object
 * @param {string} params.author - Author name
 * @param {string} params.fileName - Output file name
 */
function generatePPT(params) {
  const pptx = new PptxGenJS();
  
  // Set presentation properties
  pptx.title = params.title;
  pptx.author = params.author || 'WorkBuddy AI';
  
  // Use provided colors or default theme
  const colors = params.colors || getDefaultColors(params.title);
  
  // Generate slides
  createTitleSlide(pptx, params, colors);
  createTOCSlide(pptx, params.sections, colors);
  createContentSlides(pptx, params.sections, colors);
  createConclusionSlide(pptx, params, colors);
  
  // Save file
  return pptx.writeFile({ fileName: params.fileName || 'report.pptx' });
}

function getDefaultColors(theme) {
  // Color schemes based on theme keywords
  const theme = theme.toLowerCase();
  
  if (theme.includes('ai') || theme.includes('tech') || theme.includes('人工智能')) {
    return {
      primary: '1E3A8A',
      secondary: '3B82F6',
      accent: '06B6D4',
      light: 'F0F9FF',
      dark: '0F172A',
      white: 'FFFFFF'
    };
  } else if (theme.includes('energy') || theme.includes('green') || theme.includes('新能源')) {
    return {
      primary: '166534',
      secondary: '22C55E',
      accent: '84CC16',
      light: 'F0FDF4',
      dark: '14532D',
      white: 'FFFFFF'
    };
  } else if (theme.includes('finance') || theme.includes('money') || theme.includes('金融')) {
    return {
      primary: 'B91C1C',
      secondary: 'DC2626',
      accent: 'F59E0B',
      light: 'FEF2F2',
      dark: '7F1D1D',
      white: 'FFFFFF'
    };
  } else if (theme.includes('health') || theme.includes('medical') || theme.includes('医疗')) {
    return {
      primary: '0891B2',
      secondary: '0EA5E9',
      accent: '38BDF8',
      light: 'E0F2FE',
      dark: '164E63',
      white: 'FFFFFF'
    };
  } else {
    // Default professional blue theme
    return {
      primary: '1E40AF',
      secondary: '3B82F6',
      accent: '60A5FA',
      light: 'EFF6FF',
      dark: '1E3A8A',
      white: 'FFFFFF'
    };
  }
}

function createTitleSlide(pptx, params, colors) {
  const slide = pptx.addSlide();
  slide.background = { color: colors.dark };
  
  slide.addText(params.title, {
    x: 0.5, y: 2.5, w: 9, h: 1,
    fontSize: 40,
    fontFace: 'Arial',
    bold: true,
    color: colors.white,
    align: 'center',
    valign: 'middle'
  });
  
  if (params.subtitle) {
    slide.addText(params.subtitle, {
      x: 0.5, y: 3.8, w: 9, h: 0.6,
      fontSize: 28,
      fontFace: 'Calibri',
      color: colors.secondary,
      align: 'center',
      valign: 'middle'
    });
  }
  
  if (params.date) {
    slide.addText(params.date, {
      x: 0.5, y: 6.5, w: 9, h: 0.5,
      fontSize: 16,
      fontFace: 'Calibri',
      color: colors.light,
      align: 'center',
      valign: 'middle'
    });
  }
}

function createTOCSlide(pptx, sections, colors) {
  const slide = pptx.addSlide();
  slide.background = { color: colors.light };
  
  slide.addText('目录', {
    x: 0.5, y: 0.5, w: 9, h: 0.8,
    fontSize: 22,
    fontFace: 'Arial',
    bold: true,
    color: colors.primary
  });
  
  const tocText = sections.map((section, index) => 
    `${index + 1}、${section.title}`
  ).join('\n');
  
  slide.addText(tocText, {
    x: 1.5, y: 2, w: 7, h: 4,
    fontSize: 16,
    fontFace: 'Calibri',
    color: colors.dark
  });
}

function createContentSlides(pptx, sections, colors) {
  sections.forEach((section, sectionIndex) => {
    if (section.points && section.points.length > 0) {
      // Create multiple slides if there are many points
      const pointsPerSlide = 6;
      for (let i = 0; i < section.points.length; i += pointsPerSlide) {
        const slide = pptx.addSlide();
        slide.background = { color: colors.white };
        
        const isFirstSlide = i === 0;
        const slideTitle = isFirstSlide ? section.title : `${section.title}（续）`;
        
        slide.addText(slideTitle, {
          x: 0.5, y: 0.5, w: 9, h: 0.8,
          fontSize: 22,
          fontFace: 'Arial',
          bold: true,
          color: colors.primary
        });
        
        const pointsSubset = section.points.slice(i, i + pointsPerSlide);
        const content = pointsSubset.join('\n\n');
        
        slide.addText(content, {
          x: 0.5, y: 1.6, w: 9, h: 5,
          fontSize: 16,
          fontFace: 'Calibri',
          color: colors.dark,
          lineSpacing: 26
        });
      }
    }
  });
}

function createConclusionSlide(pptx, params, colors) {
  const slide = pptx.addSlide();
  slide.background = { color: colors.dark };
  
  slide.addText('总结与展望', {
    x: 0.5, y: 1.5, w: 9, h: 0.8,
    fontSize: 22,
    fontFace: 'Arial',
    bold: true,
    color: colors.white,
    align: 'center'
  });
  
  if (params.conclusion) {
    slide.addText(params.conclusion, {
      x: 1.5, y: 2.8, w: 7, h: 3,
      fontSize: 16,
      fontFace: 'Calibri',
      color: colors.light,
      align: 'center'
    });
  }
  
  if (params.dataSource) {
    slide.addText(`数据来源：${params.dataSource}`, {
      x: 0.5, y: 6.5, w: 9, h: 0.4,
      fontSize: 11,
      fontFace: 'Calibri',
      color: colors.light,
      align: 'center'
    });
  }
}

// Parse markdown content and extract structured data
function parseMarkdownReport(markdownContent) {
  const lines = markdownContent.split('\n');
  const sections = [];
  let currentSection = null;
  
  lines.forEach(line => {
    const match = line.match(/^#{1,2}\s+(.+)$/);
    if (match) {
      if (currentSection) {
        sections.push(currentSection);
      }
      currentSection = {
        title: match[1].trim(),
        points: []
      };
    } else if (currentSection && line.trim()) {
      const cleanLine = line.trim().replace(/^[-*•]\s*/, '');
      if (cleanLine) {
        currentSection.points.push(cleanLine);
      }
    }
  });
  
  if (currentSection) {
    sections.push(currentSection);
  }
  
  return sections;
}

// Main function to be called from command line
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.length < 2) {
    console.error('Usage: node generate_report_ppt.js <markdown-file> <output-file>');
    process.exit(1);
  }
  
  const fs = require('fs');
  const path = require('path');
  
  const markdownFile = args[0];
  const outputFile = args[1];
  
  // Read markdown file
  const markdownContent = fs.readFileSync(markdownFile, 'utf-8');
  
  // Parse content
  const sections = parseMarkdownReport(markdownContent);
  
  // Extract title from first section or file name
  const title = sections[0]?.title || path.basename(markdownFile, '.md');
  const fileName = outputFile || `${title}.pptx`;
  
  // Generate PPT
  generatePPT({
    title: title,
    subtitle: '现状、趋势与展望',
    sections: sections.slice(1), // Skip first section (it's the title)
    fileName: fileName,
    date: new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' }),
    dataSource: '基于权威报告分析'
  })
  .then(fileName => {
    console.log(`PPT generated successfully: ${fileName}`);
  })
  .catch(err => {
    console.error('Error generating PPT:', err);
    process.exit(1);
  });
}

module.exports = { generatePPT, parseMarkdownReport, getDefaultColors };
