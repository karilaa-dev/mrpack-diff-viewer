import { CircleAlertIcon, XIcon } from "lucide-react"
import { PixelIcon } from "@/components/pixel-icon"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { ThemeMenu } from "@/components/theme-menu"
import { Brand } from "@/components/brand"
import chest from "@/art/chest.svg"

interface EmptyWorkspaceProps {
  isLoading: boolean
  progress: { current: number; total: number } | null
  errors: string[]
  onChooseFiles: () => void
  onLoadDemo: () => void
  onDismissErrors: () => void
}

export function EmptyWorkspace({
  isLoading,
  progress,
  errors,
  onChooseFiles,
  onLoadDemo,
  onDismissErrors,
}: EmptyWorkspaceProps) {
  const choose = (
    <Button className="choose" onClick={onChooseFiles} disabled={isLoading}>
      {isLoading ? <Spinner /> : <PixelIcon name="folder" />}
      {isLoading && progress
        ? `Reading ${progress.current} of ${progress.total}`
        : "Choose packs"}
    </Button>
  )
  const demo = (
    <Button
      variant="ghost"
      className="demo"
      onClick={onLoadDemo}
      disabled={isLoading}
    >
      Load demo
      <PixelIcon name="arrow" />
    </Button>
  )
  const privacy = (
    <span className="privacy">
      <PixelIcon name="shield" />
      Files stay on your device
    </span>
  )
  const formats = (
    <span className="formats">
      <code>.mrpack</code> or <code>.zip</code>
    </span>
  )
  const hint = (
    <>
      <img src={chest} alt="" />
      <strong>Drop your packs here</strong>
      <span>One or more {formats} files</span>
    </>
  )

  return (
    <div className="landing">
      <header className="masthead">
        <Brand />
        <div className="preferences">
          {privacy}
          <ThemeMenu />
        </div>
      </header>
      <main>
        {!!errors.length && (
          <Alert
            variant="destructive"
            className="bg-card mx-auto mb-4 max-w-xl text-left"
          >
            <CircleAlertIcon />
            <AlertTitle>The archive could not be loaded</AlertTitle>
            <AlertDescription>
              <ul className="flex list-disc flex-col gap-1 pl-4">
                {errors.map((error, i) => (
                  <li key={i}>{error}</li>
                ))}
              </ul>
            </AlertDescription>
            <AlertAction>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={onDismissErrors}
                aria-label="Dismiss errors"
              >
                <XIcon />
              </Button>
            </AlertAction>
          </Alert>
        )}

        <section className="valley">
          <h1>Compare modpacks</h1>
          <p>Inspect a Modrinth pack or see what changed between versions.</p>
          <div className="pack-box">
            <div className="drop-zone">
              <div className="drop">{hint}</div>
              {choose}
            </div>
            <div className="sample">No packs handy? {demo}</div>
          </div>
        </section>
        <div className="mobile-privacy">{privacy}</div>
      </main>
    </div>
  )
}
