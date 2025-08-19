import { ImageIcon } from 'lucide-react'

export function MeetVoicesSection() {
  const creators = [
    {
      name: 'Michael Johnson',
      show: 'The Creative Corner',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Sarah Thompson',
      show: 'Mindful Conversations',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'David Chen',
      show: 'Tech Talk Unplugged',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Emily Ramirez',
      show: 'Stories That Matter',
      image: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ]

  return (
    <section className="py-16 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-lufga tracking-tight text-surface-900 dark:text-surface-dark-900 sm:text-4xl lg:text-5xl mb-4">
            Meet the Voices
            <span className="block mt-3">Behind the Magic</span>
          </h2>
          <p className="mx-auto max-w-2xl mt-4 font-helveticaNeue text-xl text-surface-600 dark:text-surface-dark-600">
            Discover the talented creators who inspire and entertain
          </p>
        </div>

        {/* Creators Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {creators.map((creator, index) => (
            <div key={index} className="text-center group border border-border rounded-2xl p-4 bg-gray-50 dark:bg-gray-800">
              {/* Creator Image */}
              <div className="relative mb-6 mx-auto w-64 h-64 sm:w-full sm:h-64">
                <div className="absolute inset-0 bg-surface-200 dark:bg-surface-dark-200 rounded-2xl overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={creator.image}
                    alt={creator.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay with play icon */}
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-white/90 rounded-2xl flex items-center justify-center">
                      <div className="w-0 h-0 border-l-[12px] border-l-surface-900 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                    </div>
                  </div>
                </div>
                {/* Decorative corner element */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary-500 rounded-full opacity-80"></div>
              </div>

              {/* Creator Info */}
              <div>
                <h3 className="text-xl  font-lufga font-bold text-surface-900 dark:text-surface-dark-900 mb-2">
                  {creator.name}
                </h3>
                <p className="text-surface-600 font-helveticaNeue dark:text-surface-dark-600">
                  {creator.show}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}