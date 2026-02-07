'use client'

interface SlidePreviewProps {
  slide: {
    slide_number: number
    title: string
    content: string[]
    notes?: string
  }
}

export default function SlidePreview({ slide }: SlidePreviewProps) {
  const isFirstSlide = slide.slide_number === 1

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Slide Container - 16:9 aspect ratio */}
      <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
        <div className="absolute inset-0 bg-white flex flex-col p-8">
          {isFirstSlide ? (
            // Title Slide Layout
            <div className="flex flex-col items-center justify-center h-full space-y-6">
              <h1 className="text-5xl font-bold text-primary-600 text-center px-8">
                {slide.title}
              </h1>
              {slide.content && slide.content.length > 0 && (
                <p className="text-2xl text-gray-600 text-center px-12">
                  {slide.content[0]}
                </p>
              )}
              <div className="w-32 h-1 bg-primary-500 rounded-full mt-4" />
            </div>
          ) : (
            // Content Slide Layout
            <div className="flex flex-col h-full">
              {/* Title */}
              <div className="mb-6">
                <h2 className="text-4xl font-bold text-primary-600 mb-2">
                  {slide.title}
                </h2>
                <div className="w-24 h-1 bg-primary-500 rounded-full" />
              </div>

              {/* Content */}
              <div className="flex-1 space-y-4">
                {slide.content.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-3 h-3 bg-primary-500 rounded-full mt-2" />
                    <p className="text-xl text-gray-800 leading-relaxed flex-1">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              {/* Slide Number */}
              <div className="text-right mt-4">
                <span className="text-sm text-gray-400">
                  {slide.slide_number}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Speaker Notes */}
      {slide.notes && (
        <div className="bg-gray-50 border-t border-gray-200 p-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Speaker Notes:
          </h4>
          <p className="text-sm text-gray-600">{slide.notes}</p>
        </div>
      )}
    </div>
  )
}
