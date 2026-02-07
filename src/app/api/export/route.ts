import { NextRequest, NextResponse } from 'next/server'
import { generatePPTX } from '@/lib/pptx/generator'

export async function POST(request: NextRequest) {
  try {
    const { slides } = await request.json()

    if (!slides || !Array.isArray(slides) || slides.length === 0) {
      return NextResponse.json(
        { error: 'Invalid slides data' },
        { status: 400 }
      )
    }

    // Generate PPTX file
    const pptxBuffer = await generatePPTX(slides)

    // Return as downloadable file
    return new NextResponse(pptxBuffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'Content-Disposition': 'attachment; filename="presentation.pptx"',
      },
    })

  } catch (error) {
    console.error('Export error:', error)
    return NextResponse.json(
      { error: 'Failed to export presentation' },
      { status: 500 }
    )
  }
}
