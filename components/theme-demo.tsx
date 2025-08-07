'use client'

import { ThemeToggle } from '@/components/theme-toggle'
import { SimpleThemeToggle } from '@/components/simple-theme-toggle'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function ThemeDemo() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-surface-foreground dark:text-surface-dark-foreground">
          Theme Toggle Demo
        </h1>
        <p className="text-surface-600 dark:text-surface-dark-600">
          Test both theme toggle options below
        </p>
      </div>

      {/* Theme Toggle Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 space-y-4 bg-surface dark:bg-surface-dark border-gray-200 dark:border-gray-600">
          <h3 className="text-xl font-semibold text-surface-foreground dark:text-surface-dark-foreground">
            Professional Dropdown Toggle
          </h3>
          <p className="text-surface-600 dark:text-surface-dark-600 text-sm">
            Click to see Light, Dark, and System options
          </p>
          <div className="flex justify-center">
            <ThemeToggle />
          </div>
        </Card>

        <Card className="p-6 space-y-4 bg-surface dark:bg-surface-dark border-gray-200 dark:border-gray-600">
          <h3 className="text-xl font-semibold text-surface-foreground dark:text-surface-dark-foreground">
            Simple Toggle Button
          </h3>
          <p className="text-surface-600 dark:text-surface-dark-600 text-sm">
            Click to switch between Light and Dark
          </p>
          <div className="flex justify-center">
            <SimpleThemeToggle />
          </div>
        </Card>
      </div>

      {/* Color Palette Demo */}
      <Card className="p-6 bg-surface dark:bg-surface-dark border-gray-200 dark:border-gray-600">
        <h3 className="text-xl font-semibold mb-4 text-surface-foreground dark:text-surface-dark-foreground">
          Color Palette Demo
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="space-y-2">
            <div className="w-full h-16 bg-primary-500 rounded-lg"></div>
            <p className="text-xs text-center text-surface-600 dark:text-surface-dark-600">
              Cornflower Blue
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-full h-16 bg-secondary-500 rounded-lg"></div>
            <p className="text-xs text-center text-surface-600 dark:text-surface-dark-600">
              Electric Orange
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-full h-16 bg-tertiary-500 rounded-lg"></div>
            <p className="text-xs text-center text-surface-600 dark:text-surface-dark-600">
              Midnight Blue
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-full h-16 bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-600 rounded-lg"></div>
            <p className="text-xs text-center text-surface-600 dark:text-surface-dark-600">
              Surface
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-full h-16 bg-gray-500 rounded-lg"></div>
            <p className="text-xs text-center text-surface-600 dark:text-surface-dark-600">
              Gray
            </p>
          </div>
        </div>
      </Card>

      {/* Button Examples */}
      <Card className="p-6 bg-surface dark:bg-surface-dark border-gray-200 dark:border-gray-600">
        <h3 className="text-xl font-semibold mb-4 text-surface-foreground dark:text-surface-dark-foreground">
          Button Examples
        </h3>
        <div className="flex flex-wrap gap-4">
          <Button className="bg-primary-500 hover:bg-primary-600 text-white">
            Primary Button
          </Button>
          <Button className="bg-secondary-500 hover:bg-secondary-600 text-white">
            Secondary Button
          </Button>
          <Button variant="outline" className="border-gray-300 dark:border-gray-600">
            Outline Button
          </Button>
          <Button variant="ghost">
            Ghost Button
          </Button>
        </div>
      </Card>
    </div>
  )
}
