import { PixelIcon } from "@/components/pixel-icon"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { ThemeMode } from "@/lib/types"

const labels: Record<ThemeMode, string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
}

export function ThemeMenu() {
  const { theme = "system", setTheme } = useTheme()
  const current = theme as ThemeMode

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="theme-switch"
            aria-label={`Theme: ${labels[current]}`}
          />
        }
      >
        <PixelIcon name={current} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Color mode</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={current}
            onValueChange={(value) => setTheme(value)}
          >
            <DropdownMenuRadioItem closeOnClick value="system">
              <PixelIcon name="system" />
              System
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem closeOnClick value="light">
              <PixelIcon name="light" />
              Light
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem closeOnClick value="dark">
              <PixelIcon name="dark" />
              Dark
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
