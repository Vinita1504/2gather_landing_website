'use client'

import * as React from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="relative z-50 w-10 h-10 rounded-full border-gray-200 dark:border-gray-600 bg-surface dark:bg-surface-dark hover:bg-surface-100 dark:hover:bg-surface-dark-100 transition-all duration-200 cursor-pointer"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-secondary-500" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-primary-400" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        className="z-50 bg-surface dark:bg-surface-dark border-gray-200 dark:border-gray-600 shadow-lg"
      >
        <DropdownMenuItem 
          onClick={() => setTheme('light')}
          className="cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-dark-100"
        >
          <Sun className="mr-2 h-4 w-4 text-secondary-500" />
          <span className="text-surface-foreground dark:text-surface-dark-foreground">Light</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setTheme('dark')}
          className="cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-dark-100"
        >
          <Moon className="mr-2 h-4 w-4 text-primary-500" />
          <span className="text-surface-foreground dark:text-surface-dark-foreground">Dark</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setTheme('system')}
          className="cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-dark-100"
        >
          <Monitor className="mr-2 h-4 w-4 text-gray-500" />
          <span className="text-surface-foreground dark:text-surface-dark-foreground">System</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}