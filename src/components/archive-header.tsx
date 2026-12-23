import { PlusIcon } from "lucide-react"
import { ThemeMenu } from "@/components/theme-menu"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Spinner } from "@/components/ui/spinner"
import { packDisplayName } from "@/lib/mrpack"
import type { PackData } from "@/lib/types"

interface ArchiveHeaderProps {
  pack: PackData
  comparing: boolean
  isLoading: boolean
  progress: { current: number; total: number } | null
  onChooseFiles: () => void
}

export function ArchiveHeader({
  pack,
  comparing,
  isLoading,
  progress,
  onChooseFiles,
}: ArchiveHeaderProps) {
  return (
    <header className="workspace-toolbar">
      <SidebarTrigger className="size-10" />
      <span
        className={`truncate font-semibold ${comparing ? "all-packs" : "current-pack"}`}
      >
        {comparing ? "All packs" : packDisplayName(pack)}
      </span>
      <Button
        className="add-packs"
        disabled={isLoading}
        onClick={onChooseFiles}
        aria-label="Add packs"
      >
        {isLoading ? <Spinner /> : <PlusIcon />}
        <span>
          {isLoading && progress
            ? `${progress.current} / ${progress.total}`
            : "Add packs"}
        </span>
      </Button>
      <ThemeMenu />
    </header>
  )
}
