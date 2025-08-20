import { Button } from '@/components/ui/button'
import Image from 'next/image'

export function DownloadCTASection() {
  return (
    <section className="py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative bg-primary rounded-3xl overflow-hidden">
          {/* Background decorative elements */}
          {/* <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full" />
            
          </div> */}

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center p-8 lg:p-16">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl font-lufga font-medium tracking-tight text-white sm:text-4xl lg:text-5xl mb-6">
                Download the 2gather
                <span className="block mt-3">App Today for Free!</span>
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Join a community of listeners and discover your next podcast!
              </p>
              <Button 
                size="lg"
                className="bg-secondary-500 hover:bg-secondary-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
              >
                Download App
              </Button>
            </div>

            {/* Right Content - App Preview */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative">
                <Image
                  src="/assets/download-cta-mockup.png"
                  alt="2gather App Preview"
                  width={400}
                  height={600}
                  className="max-w-full h-auto"
                  priority
                />
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-secondary-400 rounded-full opacity-80" />
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-tertiary-400 rounded-full opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}