import * as React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSearch: (term: string) => void
  searchResults?: Array<{
    id: string | number
    name: string
    description?: string
  }>
  onSelect?: (item: any) => void
}

export function CommandPalette({
  open,
  onOpenChange,
  onSearch,
  searchResults = [],
  onSelect
}: CommandPaletteProps) {
  const [searchTerm, setSearchTerm] = React.useState('')

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    onSearch(value)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            'fixed inset-0 z-50 bg-black/50 backdrop-blur-sm',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'
          )}
        />
        <Dialog.Content
          className={cn(
            'fixed left-[50%] top-[20%] z-50 w-full max-w-lg -translate-x-[50%]',
            'gap-4 border bg-background p-4 shadow-lg',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
            'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
            'data-[state=closed]:slide-out-to-left-1/2 data-[state=open]:slide-in-from-left-1/2',
            'data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-top-[48%]',
            'rounded-lg'
          )}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              className={cn(
                'w-full border-none bg-transparent py-3 pl-10 pr-4',
                'text-sm outline-none placeholder:text-muted-foreground',
                'focus:ring-0'
              )}
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <AnimatePresence>
            {searchResults.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-2 max-h-[300px] overflow-y-auto"
              >
                {searchResults.map((result) => (
                  <button
                    key={result.id}
                    className={cn(
                      'w-full rounded-lg px-4 py-2 text-left text-sm',
                      'hover:bg-accent hover:text-accent-foreground',
                      'focus:bg-accent focus:text-accent-foreground focus:outline-none'
                    )}
                    onClick={() => onSelect?.(result)}
                  >
                    <div className="font-medium">{result.name}</div>
                    {result.description && (
                      <div className="text-xs text-muted-foreground">
                        {result.description}
                      </div>
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}