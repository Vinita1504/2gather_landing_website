export function StatsSection() {
  const stats = [
    {
      value: '10K +',
      label: 'Active Listeners'
    },
    {
      value: '5K +',
      label: 'Total Episodes'
    },
    {
      value: '150 +',
      label: 'Various Topics'
    }
  ]

  return (
    <section className="bg-gradient-to-br from-tertiary-600 via-tertiary-700 to-tertiary-800 dark:from-gray-800 dark:via-gray-900 dark:to-black py-16 lg:py-24 transition-colors duration-300">
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute -top-20 -left-20 w-40 h-40 border border-white rounded-lg rotate-12" />
        <div className="absolute top-20 -right-20 w-32 h-32 border border-white rounded-lg -rotate-12" />
        <div className="absolute -bottom-20 left-1/3 w-36 h-36 border border-white rounded-lg rotate-45" />
        <div className="absolute bottom-10 right-1/4 w-28 h-28 border border-white rounded-lg -rotate-45" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              We've become a hub for{' '}
              <span className="text-transparent bg-gradient-to-r from-primary-400 to-secondary-500 bg-clip-text">
                connecting creators and
              </span>{' '}
              listeners through audio.
            </h2>
          </div>

          {/* Right content */}
          <div>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Bringing together diverse voices and stories, our platform is
              built to inspire, inform, and engage listeners around the world
              —creating meaningful connections.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}