import { Button } from '@/components/ui/button'
import { Clock, Users } from 'lucide-react'

export function DownloadCTASection() {
  return (
    <section className="py-16 lg:py-24 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full" />
            <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-white/10 rounded-full" />
            <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white/5 rounded-full" />
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center p-8 lg:p-16">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl mb-6">
                Download the 2gather
                <span className="block">App Today for Free!</span>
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
            <div className="relative">
              <div className="bg-white rounded-3xl p-6 shadow-2xl max-w-sm mx-auto">
                {/* Tab Navigation */}
                <div className="flex space-x-2 mb-6">
                  <div className="bg-secondary-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Quick join
                  </div>
                  <div className="bg-surface-200 text-surface-700 px-4 py-2 rounded-full text-sm font-medium">
                    All events
                  </div>
                </div>

                {/* Event Cards */}
                <div className="space-y-4">
                  {/* Event 1 */}
                  <div className="bg-surface-50 rounded-2xl p-4">
                    <div className="flex items-start space-x-3 mb-3">
                      <div className="w-10 h-10 bg-surface-300 rounded-full flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-surface-900">Sarah Mitchell</span>
                          <span className="text-xs text-surface-500">2 hours ago</span>
                        </div>
                        <h3 className="font-semibold text-surface-900 mb-2">
                          Morning Yoga in Golden Gate Park
                        </h3>
                        <p className="text-sm text-surface-600 mb-3">
                          Looking for 3-4 people to join morning yoga session. All levels welcome! Let's start the day with positive energy.
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-surface-500 mb-3">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>Tomorrow, 7:00 AM</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>2/5 joined</span>
                          </div>
                        </div>
                        <Button className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-medium">
                          Join Activity
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Event 2 - Partial */}
                  <div className="bg-surface-50 rounded-2xl p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-surface-300 rounded-full flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-surface-900">Yogi Adityanath</span>
                          <span className="text-xs text-surface-500">4 hours ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-secondary-400 rounded-full opacity-80" />
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-tertiary-400 rounded-full opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}