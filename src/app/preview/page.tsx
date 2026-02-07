'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import SlidePreview from '@/components/SlidePreview'
import { Download, RefreshCw } from 'lucide-react'

export default function PreviewPage() {
  const searchParams = useSearchParams()
  const [slides, setSlides] = useState<any[]>([])
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isExporting, setIsExporting] = useState(false)

  useEffect(() => {
    const slidesParam = searchParams.get('slides')
    if (slidesParam) {
      try {
        const parsedSlides = JSON.parse(decodeURIComponent(slidesParam))
        setSlides(parsedSlides)
      } catch (error) {
        console.error('Failed to parse slides:', error)
      }
    }
  }, [searchParams])

  const handleExport = async () => {
    setIsExporting(true)
    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slides }),
      })

      if (!response.ok) throw new Error('Export failed')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'presentation.pptx'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Export error:', error)
      alert('Failed to export presentation')
    } finally {
      setIsExporting(false)
    }
  }

  if (slides.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">No slides to preview</p>
          <a href="/generate" className="text-primary-600 hover:underline mt-2 inline-block">
            Generate a presentation
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Preview</h1>
            <p className="text-sm text-gray-600">
              Slide {currentSlide + 1} of {slides.length}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => window.location.href = '/generate'}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Regenerate
            </button>
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              {isExporting ? 'Exporting...' : 'Download PPTX'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Thumbnail Sidebar */}
          <div className="col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="font-semibold mb-4">Slides</h3>
              <div className="space-y-2">
                {slides.map((slide, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-full p-3 text-left rounded-lg border-2 transition ${
                      currentSlide === index
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-xs font-semibold text-gray-500 mb-1">
                      Slide {index + 1}
                    </div>
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {slide.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Slide View */}
          <div className="col-span-9">
            <SlidePreview slide={slides[currentSlide]} />
            
            {/* Navigation */}
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                disabled={currentSlide === 0}
                className="px-6 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
                disabled={currentSlide === slides.length - 1}
                className="px-6 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
