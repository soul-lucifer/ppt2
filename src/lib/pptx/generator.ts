import PptxGenJS from 'pptxgenjs'

interface SlideContent {
  slide_number: number
  title: string
  content: string[]
  notes?: string
}

export async function generatePPTX(slides: SlideContent[]): Promise<Buffer> {
  const pptx = new PptxGenJS()

  // Configure presentation
  pptx.layout = 'LAYOUT_16x9'
  pptx.author = 'AI Presentation Generator'
  pptx.company = 'AI Slides'
  pptx.subject = 'AI Generated Presentation'

  // Define color scheme
  const colors = {
    primary: '2563EB',
    secondary: '64748B',
    accent: '3B82F6',
    text: '1E293B',
    light: 'F1F5F9',
  }

  // Generate slides
  slides.forEach((slideData, index) => {
    const slide = pptx.addSlide()

    // Background
    slide.background = { color: 'FFFFFF' }

    if (index === 0) {
      // Title slide
      slide.addText(slideData.title, {
        x: 0.5,
        y: 2.5,
        w: 9,
        h: 1.5,
        fontSize: 44,
        bold: true,
        color: colors.primary,
        align: 'center',
        valign: 'middle',
      })

      if (slideData.content && slideData.content.length > 0) {
        slide.addText(slideData.content[0], {
          x: 0.5,
          y: 4.2,
          w: 9,
          h: 0.5,
          fontSize: 20,
          color: colors.secondary,
          align: 'center',
        })
      }

      // Add decorative element
      slide.addShape('rect', {
        x: 4,
        y: 5,
        w: 2,
        h: 0.05,
        fill: { color: colors.accent },
      })

    } else if (index === slides.length - 1) {
      // Conclusion slide
      slide.addText(slideData.title, {
        x: 0.5,
        y: 1,
        w: 9,
        h: 0.8,
        fontSize: 40,
        bold: true,
        color: colors.primary,
        align: 'center',
      })

      slide.addText(slideData.content, {
        x: 1.5,
        y: 2.2,
        w: 7,
        h: 3,
        fontSize: 20,
        bullet: { type: 'number' },
        color: colors.text,
        lineSpacing: 32,
      })

    } else {
      // Content slide
      // Title
      slide.addText(slideData.title, {
        x: 0.5,
        y: 0.5,
        w: 9,
        h: 0.7,
        fontSize: 32,
        bold: true,
        color: colors.primary,
      })

      // Title underline
      slide.addShape('rect', {
        x: 0.5,
        y: 1.25,
        w: 2,
        h: 0.05,
        fill: { color: colors.accent },
      })

      // Content bullets
      slide.addText(slideData.content, {
        x: 0.8,
        y: 1.8,
        w: 8.4,
        h: 3.5,
        fontSize: 18,
        bullet: true,
        color: colors.text,
        lineSpacing: 28,
      })
    }

    // Add slide number (except title slide)
    if (index > 0) {
      slide.addText(`${index + 1}`, {
        x: 9.2,
        y: 5.2,
        w: 0.5,
        h: 0.3,
        fontSize: 12,
        color: colors.secondary,
        align: 'right',
      })
    }

    // Add speaker notes if available
    if (slideData.notes) {
      slide.addNotes(slideData.notes)
    }
  })

  // Generate and return buffer
  const buffer = await pptx.write({ outputType: 'nodebuffer' }) as Buffer
  return buffer
}
