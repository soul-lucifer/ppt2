'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sparkles, Zap, Download, Layout } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [topic, setTopic] = useState('')

  const handleQuickStart = (e: React.FormEvent) => {
    e.preventDefault()
    if (topic.trim()) {
      router.push(`/generate?topic=${encodeURIComponent(topic)}`)
    }
  }

  const examplePrompts = [
    'Climate change solutions for 2030',
    'Introduction to Machine Learning',
    'Quarterly business review Q4 2025',
    'Healthy eating habits presentation',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Create Amazing Presentations
            <span className="block text-primary-600 mt-2">
              Powered by AI
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Transform your ideas into professional PowerPoint presentations in seconds.
            Just describe your topic, and let AI do the rest.
          </p>

          {/* Quick Start Form */}
          <form onSubmit={handleQuickStart} className="max-w-2xl mx-auto mb-8">
            <div className="flex gap-4">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Introduction to quantum computing..."
                className="flex-1 px-6 py-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Generate
              </button>
            </div>
          </form>

          {/* Example Prompts */}
          <div className="max-w-2xl mx-auto">
            <p className="text-sm text-gray-500 mb-3">Try these examples:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {examplePrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setTopic(prompt)}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:border-primary-500 hover:text-primary-600 transition"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
              <Zap className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Lightning Fast</h3>
            <p className="text-gray-600">
              Generate complete presentations in under a minute. No more hours of manual work.
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
              <Layout className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Professional Design</h3>
            <p className="text-gray-600">
              Beautiful templates and layouts that make your content shine.
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
              <Download className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Export Ready</h3>
            <p className="text-gray-600">
              Download as PowerPoint (.pptx) and edit in any presentation software.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-semibold mb-2">Describe Your Topic</h4>
              <p className="text-sm text-gray-600">
                Tell us what your presentation is about
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-semibold mb-2">AI Creates Content</h4>
              <p className="text-sm text-gray-600">
                Our AI generates slides with relevant content
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-semibold mb-2">Review & Edit</h4>
              <p className="text-sm text-gray-600">
                Preview and regenerate any slide
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h4 className="font-semibold mb-2">Download & Present</h4>
              <p className="text-sm text-gray-600">
                Export as PowerPoint and you're ready
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Create your first presentation in seconds
        </p>
        <a
          href="/generate"
          className="inline-flex items-center px-8 py-4 bg-primary-600 text-white font-semibold text-lg rounded-lg hover:bg-primary-700 transition"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Start Generating
        </a>
      </div>
    </div>
  )
}
