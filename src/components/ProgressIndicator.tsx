'use client'

import { Search, Sparkles, Layout, CheckCircle } from 'lucide-react'

interface ProgressIndicatorProps {
  stage: 'idle' | 'analyzing' | 'generating' | 'formatting' | 'complete'
  progress: number
}

export default function ProgressIndicator({ stage, progress }: ProgressIndicatorProps) {
  const stages = [
    { id: 'analyzing', label: 'Analyzing topic', icon: Search },
    { id: 'generating', label: 'Generating content', icon: Sparkles },
    { id: 'formatting', label: 'Formatting slides', icon: Layout },
    { id: 'complete', label: 'Complete!', icon: CheckCircle },
  ]

  const getStageIndex = () => {
    return stages.findIndex(s => s.id === stage)
  }

  const currentIndex = getStageIndex()

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <div className="space-y-8">
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm font-medium text-primary-600">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-primary-600 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Stage Indicators */}
        <div className="space-y-4">
          {stages.map((s, index) => {
            const Icon = s.icon
            const isActive = s.id === stage
            const isComplete = index < currentIndex
            const isPending = index > currentIndex

            return (
              <div
                key={s.id}
                className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                  isActive
                    ? 'bg-primary-50 border-2 border-primary-500'
                    : isComplete
                    ? 'bg-green-50 border-2 border-green-500'
                    : 'bg-gray-50 border-2 border-gray-200'
                }`}
              >
                <div
                  className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                    isActive
                      ? 'bg-primary-600 animate-pulse'
                      : isComplete
                      ? 'bg-green-600'
                      : 'bg-gray-300'
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      isActive || isComplete ? 'text-white' : 'text-gray-500'
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <h3
                    className={`font-semibold ${
                      isActive
                        ? 'text-primary-900'
                        : isComplete
                        ? 'text-green-900'
                        : 'text-gray-500'
                    }`}
                  >
                    {s.label}
                  </h3>
                  {isActive && (
                    <p className="text-sm text-primary-700 mt-1">
                      This may take a moment...
                    </p>
                  )}
                  {isComplete && (
                    <p className="text-sm text-green-700 mt-1">✓ Done</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Fun messages */}
        <div className="text-center py-4">
          <p className="text-gray-600 italic">
            {stage === 'analyzing' && "🔍 Understanding your topic..."}
            {stage === 'generating' && "✨ Creating engaging content..."}
            {stage === 'formatting' && "🎨 Making it look beautiful..."}
            {stage === 'complete' && "🎉 Your presentation is ready!"}
          </p>
        </div>
      </div>
    </div>
  )
}
