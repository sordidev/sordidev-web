import { Command } from 'cmdk'
import { ArrowUpRight, CornerDownLeft, FileText, Moon, Sun } from 'lucide-react'
import type { ReactNode } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Prompt } from '@/components/terminal/prompt'
import { shell, social, ui } from '@/data/portfolio'
import { useResume } from '@/hooks/use-resume'
import { useTheme } from '@/hooks/use-theme'
import { goToSection } from '@/lib/navigation'

const groupClass =
  '[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-micro [&_[cmdk-group-heading]]:text-faint'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { theme, toggle } = useTheme()
  const { openResume } = useResume()

  const run = (action: () => void) => {
    onOpenChange(false)
    requestAnimationFrame(action)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby="palette-description">
        <DialogTitle className="sr-only">{ui.labels.openNav}</DialogTitle>
        <DialogDescription id="palette-description" className="sr-only">
          {ui.labels.navPlaceholder}
        </DialogDescription>

        <Command
          loop
          className="flex max-h-[min(24rem,70vh)] flex-col"
          filter={(value, search) => (value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0)}
        >
          <div className="flex items-center gap-2 border-b border-rule px-4 py-3">
            <Prompt user={shell.visitor} className="text-micro" />
            <Command.Input
              autoFocus
              placeholder={ui.labels.navPlaceholder}
              className="h-5 flex-1 bg-transparent font-mono text-mono text-ink outline-none placeholder:text-faint"
            />
          </div>

          <Command.List className="overflow-y-auto overscroll-contain p-1.5">
            <Command.Empty className="px-3 py-6 text-center font-mono text-micro text-faint">
              {ui.labels.navEmpty}
            </Command.Empty>

            <Command.Group heading={ui.labels.navSections} className={groupClass}>
              {ui.nav.map((item) => (
                <Item
                  key={item.id}
                  value={`${item.label} ${item.hint}`}
                  onSelect={() => run(() => goToSection(item.id))}
                >
                  <span className="text-ink">cd ~/{item.id === 'home' ? '' : item.id}</span>
                  <span className="ml-auto truncate pl-4 text-faint">{item.hint}</span>
                </Item>
              ))}
            </Command.Group>

            <Command.Group heading={ui.labels.navLinks} className={groupClass}>
              {social.map((link) =>
                link.id === 'resume' ? (
                  <Item
                    key={link.id}
                    value={`${link.label} ${link.handle} curriculo resume cv`}
                    onSelect={() => run(openResume)}
                  >
                    <span className="text-ink">open {link.label}</span>
                    <span className="ml-auto truncate pl-4 text-faint">{link.handle}</span>
                    <FileText className="size-3 shrink-0 text-faint" />
                  </Item>
                ) : (
                  <Item
                    key={link.id}
                    value={`${link.label} ${link.handle}`}
                    onSelect={() =>
                      run(() => window.open(link.url, link.external ? '_blank' : '_self', 'noopener,noreferrer'))
                    }
                  >
                    <span className="text-ink">open {link.label}</span>
                    <span className="ml-auto truncate pl-4 text-faint">{link.handle}</span>
                    <ArrowUpRight className="size-3 shrink-0 text-faint" />
                  </Item>
                ),
              )}
            </Command.Group>

            <Command.Group heading="theme" className={groupClass}>
              <Item value="theme tema dark light" onSelect={() => run(toggle)}>
                {theme === 'dark' ? <Sun className="size-3 text-faint" /> : <Moon className="size-3 text-faint" />}
                <span className="text-ink">theme --{theme === 'dark' ? 'light' : 'dark'}</span>
                <span className="ml-auto pl-4 text-faint">{ui.labels.toggleTheme}</span>
              </Item>
            </Command.Group>
          </Command.List>

          <div className="flex items-center gap-4 border-t border-rule px-4 py-2 font-mono text-micro text-faint">
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="size-3" /> {ui.labels.navHintSelect}
            </span>
            <span>{ui.labels.navHintClose}</span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function Item({ value, onSelect, children }: { value: string; onSelect: () => void; children: ReactNode }) {
  return (
    <Command.Item
      value={value}
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-2 px-3 py-2 font-mono text-mono text-muted data-[selected=true]:bg-sunken data-[selected=true]:text-ink"
    >
      {children}
    </Command.Item>
  )
}
