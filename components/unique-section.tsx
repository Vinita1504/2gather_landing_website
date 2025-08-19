import { CheckCircle } from 'lucide-react'
import Image from 'next/image'

export function UniqueSection() {
  return (
    <section className="py-4 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-bold  font-lufga tracking-tight text-surface-900 dark:text-surface-dark-900 sm:text-4xl lg:text-5xl mb-4">
            Discover What{' '}
            <span className="block mt-3">Makes Us Truly Unique</span>
          </h2>
          <p className="mx-auto max-w-2xl text-xl mt-6 font-helveticaNeue text-surface-500 dark:text-surface-dark-600">
            Experience a platform thoughtfully designed with you in mind
          </p>
        </div>

        
        {/* Image Section */}
        <div className="relative">
          <div className="flex justify-center">
            <Image
              src="/assets/unique-section.png"
              alt="Unique Features"
              width={600}
              height={500}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}