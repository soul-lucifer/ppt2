'use client'

import { useState } from 'react'
import { Sparkles } from 'lucide-react'

interface GeneratorFormProps {
  onSubmit: (data: any) => void
  initialTopic?: string
}

export default function GeneratorForm({ onSubmit, initialTopic = '' }: GeneratorFormProps) {
  const [formData, setFormData] = useState({
    topic: initialTopic,
    numSlides: 5,
    audience: 'general',
    tone: 'professional',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8 space-y-6">
      {/* Topic Input */}
      <div>
        <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
          Presentation Topic *
        </label>
        <input
          type="text"
          id="topic"
          value={formData.topic}
          onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
          placeholder="e.g., Introduction to Artificial Intelligence"
          required
          minLength={3}
          maxLength={200}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <p className="mt-1 text-sm text-gray-500">
          Describe what your presentation should be about
        </p>
      </div>

      {/* Number of Slides */}
      <div>
        <label htmlFor="numSlides" className="block text-sm font-medium text-gray-700 mb-2">
          Number of Slides: {formData.numSlides}
        </label>
        <input
          type="range"
          id="numSlides"
          min="3"
          max="15"
          value={formData.numSlides}
          onChange={(e) => setFormData({ ...formData, numSlides: parseInt(e.target.value) })}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>3 slides</span>
          <span>15 slides</span>
        </div>
      </div>

      {/* Audience */}
      <div>
        <label htmlFor="audience" className="block text-sm font-medium text-gray-700 mb-2">
          Target Audience
        </label>
        <select
          id="audience"
          value={formData.audience}
          onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="general">General Audience</option>
          <option value="technical">Technical Professionals</option>
          <option value="executive">Executives/Management</option>
          <option value="academic">Academic/Students</option>
        </select>
      </div>

      {/* Tone */}
      <div>
        <label htmlFor="tone" className="block text-sm font-medium text-gray-700 mb-2">
          Presentation Tone
        </label>
        <select
          id="tone"
          value={formData.tone}
          onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="professional">Professional</option>
          <option value="casual">Casual & Friendly</option>
          <option value="persuasive">Persuasive</option>
          <option value="educational">Educational</option>
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full px-6 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition flex items-center justify-center gap-2 text-lg"
      >
        <Sparkles className="w-5 h-5" />
        Generate Presentation
      </button>

      <p className="text-xs text-gray-500 text-center">
        Generation typically takes 30-60 seconds
      </p>
    </form>
  )
}
