import Image from 'next/image'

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
    <section className="bg-primary dark:bg-primary/30 py-16 lg:py-24 relative overflow-hidden ">
      {/* Background geometric pattern */}
      
      {/* Logo mark positioned at left top center */}
      <div className="absolute -top-28 -left-28 z-10 opacity-30">
        <div className="w-[28rem] h-[28rem] relative ">
          <Image
            src="/logo/white-logo-mark.png"
            alt="2Gather Logo Mark"
            fill
            className="object-contain rotate-[34deg]"
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-36 items-center">
          {/* Left content - Headline */}
          <div className='font-lufga'>
            <h2 className="text-3xl font-regular tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
              <div>We've become a hub for</div>
              <div className='py-4'>
                connecting creators and
              </div>
              <div className='text-muted-foreground'>listeners through audio.</div>
            </h2>
          </div>

          {/* Right content - Description and Stats */}
          <div>
            <p className="text-lg font-helveticaNeue  text-white mb-8 leading-relaxed">
              Bringing together diverse voices and stories, our platform is
              built to inspire, inform, and engage listeners around the world
              —creating meaningful connections.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="text-3xl sm:text-5xl lg:text-5xl font-medium font-helveticaNeue text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white font-helveticaNeue text-lg ">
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