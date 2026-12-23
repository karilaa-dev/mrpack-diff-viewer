const paths = {
  folder:
    "M1 2h6v1h1v1h6v2H7V5H6V4H2v7h1V9h1V7h12v3h-1v2h-1v2H1v-1H0V3h1zm5 7v2H5v1h7v-1h1V9z",
  arrow: "M8 2h2v2h2v2h2v1h1v2h-1v1h-2v2h-2v2H8v-2h1v-2h2V9H1V7h10V6H9V4H8z",
  shield:
    "M6 0h4v1h3v1h2v8h-1v2h-2v2h-2v1H9v1H7v-1H6v-1H4v-2H2v-2H1V2h2V1h3zm0 3H3v6h1v2h2v1h1v1h2v-1h1v-1h2V9h1V3h-3V2H6zM4 7h2v1h1V7h1V6h1V5h3v1h-1v1h-1v1H9v1H8v1H6V9H5V8H4z",
  system: "M1 1h14v1h1v9h-1v1H9v1h3v2H4v-2h3v-1H1v-1H0V2h1zm1 2v7h12V3z",
  light:
    "M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zm13 0h3v2h-3zM2 2h2v2H2zm10 0h2v2h-2zM2 12h2v2H2zm10 0h2v2h-2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1zm0 2v4h4V6z",
  dark: "M6 1h3v2H8v4h1v1h1v1h4V8h1v3h-1v2h-2v1h-2v1H5v-1H3v-2H2v-2H1V6h1V4h1V3h2V2h1zm0 3H5v1H4v1H3v4h1v2h2v1h4v-1h2v-1H9v-1H8V9H7V8H6zM12 1h1v2h2v1h-2v2h-1V4h-2V3h2z",
}

export function PixelIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      <path fillRule="evenodd" d={paths[name]} />
    </svg>
  )
}
