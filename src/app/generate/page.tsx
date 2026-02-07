'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import GeneratorForm from '@/components/GeneratorForm'
import ProgressIndicator from '@/components/ProgressIndicator'
import SlidePreview from '@/components/SlidePreview'

export default function GeneratePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialTopic = searchParams.get('topic') || ''

  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState<'idle' | 'analyzing' | 'generating' | 'formatting' | 'complete'>('idle')
  const [slides, setSlides] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async (formData: any) => {
    setIsGenerating(true)
    setError(null)
    setStage('analyzing')
    setProgress(10)

    try {
      // Simulate AI processing stages
      await new Promise(resolve => setTimeout(resolve, 1000))
      setStage('generating')
      setProgress(40)

      // Call API to generate presentation
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Generation failed')
      }

      const data = await response.json()
      
      setStage('formatting')
      setProgress(80)
      await new Promise(resolve => setTimeout(resolve, 500))

      setSlides(data.slides)
      setStage('complete')
      setProgress(100)

      // Redirect to preview
      setTimeout(() => {
        router.push('/preview?slides=' + encodeURIComponent(JSON.stringify(data.slides)))
      }, 1000)

    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
      setStage('idle')
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Generate Your Presentation
          </h1>
          <p className="text-lg text-gray-600">
            Fill in the details and let AI create your slides
          </p>
        </div>

        {!isGenerating ? (
          <div className="max-w-3xl">
            <GeneratorForm 
              onSubmit={handleGenerate} 
              initialTopic={initialTopic}
            />
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <ProgressIndicator stage={stage} progress={progress} />
          </div>
        )}
      </div>
    </div>
  )
}
