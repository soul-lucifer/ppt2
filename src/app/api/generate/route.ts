import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const GenerateSchema = z.object({
  topic: z.string().min(3).max(200),
  numSlides: z.number().int().min(1).max(20).default(5),
  audience: z.enum(['general', 'technical', 'executive', 'academic']).default('general'),
  tone: z.enum(['professional', 'casual', 'persuasive', 'educational']).default('professional'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = GenerateSchema.parse(body)

    // Call Python AI service (or use fallback)
    const pythonServiceUrl = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000'
    
    let slides
    
    try {
      // Try to call Python service
      const response = await fetch(`${pythonServiceUrl}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
        signal: AbortSignal.timeout(50000), // 50 second timeout
      })

      if (!response.ok) {
        throw new Error('Python service failed')
      }

      const data = await response.json()
      slides = data.slides
    } catch (pythonError) {
      console.error('Python service error:', pythonError)
      // Fallback: Generate simple slides without AI
      slides = generateFallbackSlides(validated)
    }

    return NextResponse.json({ 
      slides,
      metadata: {
        topic: validated.topic,
        generated_at: new Date().toISOString()
      }
    })

  } catch (error: any) {
    console.error('Generation error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to generate presentation' },
      { status: 500 }
    )
  }
}

// Fallback function when AI service is unavailable
function generateFallbackSlides(data: z.infer<typeof GenerateSchema>) {
  const slides = []

  // Title slide
  slides.push({
    slide_number: 1,
    title: data.topic,
    content: ['A presentation overview'],
    notes: 'Introduction to the topic'
  })

  // Content slides
  for (let i = 2; i <= data.numSlides - 1; i++) {
    slides.push({
      slide_number: i,
      title: `Key Point ${i - 1}`,
      content: [
        `Important aspect of ${data.topic}`,
        'Supporting details and examples',
        'Relevant data or statistics',
        'Actionable insights'
      ],
      notes: `Expand on this section about ${data.topic}`
    })
  }

  // Conclusion slide
  slides.push({
    slide_number: data.numSlides,
    title: 'Conclusion',
    content: [
      'Summary of key points',
      'Main takeaways',
      'Next steps or call to action',
      'Thank you for your attention'
    ],
    notes: 'Wrap up the presentation'
  })

  return slides
}
