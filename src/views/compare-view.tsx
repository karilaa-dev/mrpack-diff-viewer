import { useEffect, useMemo, useRef, useState } from "react"
import {
  ChevronRight,
  GitCompareArrowsIcon,
  PackageSearchIcon,
} from "lucide-react"

import { DetailSheet, type DetailSelection } from "@/components/detail-sheet"
import { SearchField } from "@/components/search-field"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { comparePacks, metadataDisplayValue } from "@/lib/diff"
import { formatBytes, modVersionLabel, packDisplayName } from "@/lib/mrpack"
import type {
  AdditionalFile,
  DiffKind,
  DiffRow,
  MetadataRow,
  ModEntry,
  PackData,
} from "@/lib/types"

type CompareFilter = "all" | "missing" | "version" | "details"
type SectionKind = "metadata" | "mods" | "files"
type AnyDiffRow =
  DiffRow<MetadataRow> | DiffRow<ModEntry> | DiffRow<AdditionalFile>

function statusLabel(kind: DiffKind) {
  return kind === "missing"
    ? "Missing"
    : kind === "version"
      ? "Version"
      : kind === "details"
        ? "Details"
        : "Changed"
}

function StatusBadge({ kind }: { kind: DiffKind }) {
  const variant =
    kind === "missing"
      ? "destructive"
      : kind === "version"
        ? "warning"
        : "secondary"
  return <Badge variant={variant}>{statusLabel(kind)}</Badge>
}

function matchesFilter(kind: DiffKind, filter: CompareFilter) {
  if (filter === "all") return true
  if (filter === "details") return kind === "details" || kind === "changed"
  return kind === filter
}

function renderValue(
  value: MetadataRow | ModEntry | AdditionalFile | undefined,
  section: SectionKind,
  packName: string,
  onSelect: (selection: DetailSelection) => void,
) {
  if (!value) return <span className="text-muted-foreground">Not present</span>

  if (section === "metadata") {
    return (
      <span className="font-mono text-[.8125rem]">
        {metadataDisplayValue(value as MetadataRow)}
      </span>
    )
  }

  const selection: DetailSelection =
    section === "mods"
      ? { kind: "mod", value: value as ModEntry }
      : { kind: "file", value: value as AdditionalFile }
  const label =
    selection.kind === "mod"
      ? modVersionLabel(selection.value)
      : formatBytes(selection.value.fileSize)
  return (
    <button
      type="button"
      className="record"
      aria-label={`View details for ${label} in ${packName}`}
      onClick={() => onSelect(selection)}
    >
      <span>{label}</span>
      <ChevronRight aria-hidden />
    </button>
  )
}

function ComparisonLedger({
  cards,
  rows,
  packs,
  section,
  onSelect,
}: {
  cards: boolean
  rows: AnyDiffRow[]
  packs: PackData[]
  section: SectionKind
  onSelect: (selection: DetailSelection) => void
}) {
  if (!cards)
    return (
      <div className="archive-ledger">
        <Table>
          <TableCaption className="sr-only">
            {section} differences across loaded packs
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col" className="w-1/3">
                Change
              </TableHead>
              {packs.map((pack) => (
                <TableHead scope="col" key={pack.id}>
                  <span className="pack-tab">{packDisplayName(pack)}</span>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.key}>
                <th scope="row">
                  <span className="change-name">
                    <strong className="min-w-0">{row.label}</strong>
                    <StatusBadge kind={row.kind} />
                  </span>
                </th>
                {packs.map((pack, index) => (
                  <TableCell key={pack.id}>
                    {renderValue(
                      row.vals[index],
                      section,
                      packDisplayName(pack),
                      onSelect,
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  return (
    <div className="diff-cards">
      {rows.map((row) => (
        <Card
          key={row.key}
          size="sm"
          className="border-l-primary/60 border-l-2"
        >
          <CardHeader>
            <CardTitle className="break-words">{row.label}</CardTitle>
            <CardDescription>
              <StatusBadge kind={row.kind} />
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {packs.map((pack, index) => (
              <div key={pack.id} className="flex flex-col gap-1.5">
                {index ? <Separator /> : null}
                <strong className="text-[0.625rem] tracking-[0.06em] uppercase">
                  {packDisplayName(pack)}
                </strong>
                {renderValue(
                  row.vals[index],
                  section,
                  packDisplayName(pack),
                  onSelect,
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function ComparisonSection({
  title,
  cards,
  rows,
  packs,
  section,
  onSelect,
}: {
  title: string
  cards: boolean
  rows: AnyDiffRow[]
  packs: PackData[]
  section: SectionKind
  onSelect: (selection: DetailSelection) => void
}) {
  if (!rows.length) return null

  return (
    <AccordionItem value={section}>
      <AccordionTrigger className="py-2.5">
        <span className="flex items-center gap-1.5">
          <span className="font-heading text-sm font-semibold">{title}</span>
          <Badge variant="outline">{rows.length}</Badge>
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <ComparisonLedger
          cards={cards}
          rows={rows}
          packs={packs}
          section={section}
          onSelect={onSelect}
        />
      </AccordionContent>
    </AccordionItem>
  )
}

export function CompareView({ packs }: { packs: PackData[] }) {
  const container = useRef<HTMLDivElement>(null)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const rem = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      )
      setNarrow(entry.contentRect.width <= 43 * rem)
    })
    observer.observe(container.current!)
    return () => observer.disconnect()
  }, [])

  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<CompareFilter>("all")
  const [selection, setSelection] = useState<DetailSelection | null>(null)
  const diff = useMemo(() => comparePacks(packs), [packs])
  const needle = query.trim().toLowerCase()

  function filterRows<T>(rows: DiffRow<T>[]) {
    return rows.filter(
      (row) =>
        matchesFilter(row.kind, filter) &&
        (!needle || row.label.toLowerCase().includes(needle)),
    )
  }

  const metadata = filterRows(diff.metadata)
  const mods = filterRows(diff.mods)
  const files = filterRows(diff.files)
  const visibleTotal = metadata.length + mods.length + files.length
  const total = diff.metadata.length + diff.mods.length + diff.files.length

  const sections: SectionKind[] = ["mods", "files", "metadata"]
  const titles = {
    metadata: "Metadata",
    mods: "Mods",
    files: "Additional files",
  }
  const rows = { metadata, mods, files }
  return (
    <div ref={container} className="comparison">
      <div className="manifest-gutter">
        <h1 className="manifest-title">Pack comparison</h1>
        <p role="status">
          {visibleTotal === total ? total : `${visibleTotal} of ${total}`}{" "}
          {total === 1 ? "difference" : "differences"} across {packs.length}{" "}
          packs
        </p>
      </div>
      <div className="filter-bar">
        <SearchField
          label="Filter differences"
          placeholder="Search differences…"
          value={query}
          onChange={setQuery}
        />

        <ToggleGroup
          aria-label="Change type"
          variant="outline"
          size="sm"
          spacing={1}
          value={[filter]}
          onValueChange={(values) =>
            values[0] && setFilter(values[0] as CompareFilter)
          }
        >
          <ToggleGroupItem value="all">All</ToggleGroupItem>
          <ToggleGroupItem value="missing">Missing</ToggleGroupItem>
          <ToggleGroupItem value="version">Version</ToggleGroupItem>
          <ToggleGroupItem value="details">Details</ToggleGroupItem>
        </ToggleGroup>
      </div>

      {visibleTotal ? (
        <Accordion multiple defaultValue={["metadata", "mods", "files"]}>
          {sections.map((section) => (
            <ComparisonSection
              key={section}
              cards={narrow}
              title={titles[section]}
              rows={rows[section]}
              packs={packs}
              section={section}
              onSelect={setSelection}
            />
          ))}
        </Accordion>
      ) : (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              {total ? <PackageSearchIcon /> : <GitCompareArrowsIcon />}
            </EmptyMedia>
            <EmptyTitle>
              {total ? "No matching differences" : "These packs match"}
            </EmptyTitle>
            <EmptyDescription>
              {total
                ? "Clear the search or choose another change type."
                : "No metadata, mod, or additional-file differences were found."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      <DetailSheet
        selection={selection}
        onOpenChange={(open) => !open && setSelection(null)}
      />
    </div>
  )
}
