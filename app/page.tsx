'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  const handleStartQuiz = () => {
    // Navigate to quiz or scroll to quiz section
    console.log('Starting fraud defense quiz')
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 via-pink-50 to-orange-50 px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Top Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-200 rounded-full text-sm font-medium text-pink-900">
            <span className="text-base">📝</span>
            <span>不需輸入個人資料</span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-200 rounded-full text-sm font-medium text-pink-900">
            <span className="text-base">⏱️</span>
            <span>約 2–3 分鐘</span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-200 rounded-full text-sm font-medium text-pink-900">
            <span className="text-base">🛡️</span>
            <span>測試你的防詐反應</span>
          </div>
        </div>

        {/* Main Heading */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
            <span className="text-slate-700">如果詐騙真的發生，</span>
            <br />
            <span className="text-pink-500 bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">
              你會怎麼反應？
            </span>
            <br />
            <span className="text-slate-700">用 10 個真實情境，</span>
            <br />
            <span className="text-slate-700">看見你在壓力當下的第一選擇。</span>
          </h1>
        </div>

        {/* Features List */}
        <div className="space-y-4 mb-12">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <div className="flex items-center justify-center h-6 w-6 rounded-full bg-pink-500">
                <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <span className="text-slate-700 text-base">不需輸入金額或個人資料</span>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <div className="flex items-center justify-center h-6 w-6 rounded-full bg-pink-500">
                <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <span className="text-slate-700 text-base">沒有對錯，也不貼標籤</span>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <div className="flex items-center justify-center h-6 w-6 rounded-full bg-pink-500">
                <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <span className="text-slate-700 text-base">結果會告訴你目前的防禦反應類型</span>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mb-12">
          <button
            onClick={handleStartQuiz}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-400 to-orange-400 hover:from-pink-500 hover:to-orange-500 text-white font-bold text-lg rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            <span>👉 確認你的防詐反應</span>
          </button>
        </div>

        {/* Time Info */}
        <p className="text-center text-slate-600 text-sm mb-4">約 2–3 分鐘完成</p>

        {/* Closing Message */}
        <div className="text-center">
          <p className="text-slate-700 text-base">
            你不需要立刻改變什麼，
            <br />
            <span className="font-semibold">先理解自己的反應模式就好。</span>
          </p>
        </div>
      </div>
    </main>
  )
}
