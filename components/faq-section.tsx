'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'What is 2gather?',
      answer: '2gather is a podcast platform designed to connect creators and listeners through engaging audio content. We offer a wide variety of podcasts across different genres, allowing users to discover new shows and enjoy seamless listening experiences.'
    },
    {
      question: 'How can I download the 2gather app?',
      answer: 'You can download the 2gather app from the App Store for iOS devices or Google Play Store for Android devices. Simply search for "2gather" and install the app to get started.'
    },
    {
      question: 'Do I need to create an account on 2gather?',
      answer: 'While you can browse some content without an account, creating a free account unlocks additional features like personalized recommendations, playlist creation, and the ability to follow your favorite creators.'
    },
    {
      question: 'Can I list events?',
      answer: 'Yes! 2gather allows users to create and list events related to podcasts, meetups, and community gatherings. You can organize listening parties, creator meetups, and other audio-focused events.'
    },
    {
      question: 'How can I become a partner in 2gather?',
      answer: 'We welcome partnerships with content creators, brands, and organizations. Contact our partnership team through the "For Business" section to explore collaboration opportunities and learn about our creator program.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-16 lg:py-24 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-lufga font-bold tracking-tight text-surface-900 dark:text-surface-dark-900 sm:text-4xl lg:text-5xl mb-4">
            Frequently
            <span className="block mt-3">Asked Questions</span>
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white dark:bg-surface-dark-50 rounded-2xl border border-surface-200 dark:border-surface-dark-200 overflow-hidden transition-all duration-300 hover:shadow-lg"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-surface-50 dark:hover:bg-surface-dark-100 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-dark-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-surface-600 dark:text-surface-dark-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-surface-600 dark:text-surface-dark-600" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <div className="pt-2 border-t border-surface-200 dark:border-surface-dark-200">
                    <p className="text-surface-600 dark:text-surface-dark-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}