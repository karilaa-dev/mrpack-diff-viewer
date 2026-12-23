// Static assets are served by Cloudflare before requests reach this handler.
export interface ProjectInfo {
  title: string
  description: string
  icon: string | null
}

export default {
  async fetch(request: Request): Promise<Response> {
    const id = new URL(request.url).pathname.match(
      /^\/api\/project\/([a-zA-Z0-9]{8})$/,
    )?.[1]
    if (!id) return new Response(null, { status: 404 })
    if (request.method !== "GET") {
      return new Response(null, { status: 405, headers: { Allow: "GET" } })
    }

    try {
      const response = await fetch(
        `https://api.modrinth.com/v2/project/${id}`,
        {
          headers: {
            "User-Agent":
              "karilaa-dev/mrpack-diff-viewer/1.0 (mrpack-diff.karilaa.dev)",
          },
          signal: AbortSignal.timeout(5000),
          redirect: "manual",
        },
      )
      if (!response.ok)
        return new Response(null, {
          status: response.status === 404 ? 404 : 502,
        })
      const project = (await response.json()) as Record<string, unknown>
      if (
        project.id !== id ||
        typeof project.title !== "string" ||
        !project.title.trim()
      ) {
        return new Response(null, { status: 502 })
      }
      const info: ProjectInfo = {
        title: project.title,
        description:
          typeof project.description === "string" ? project.description : "",
        icon:
          typeof project.icon_url === "string" &&
          project.icon_url.startsWith("https://cdn.modrinth.com/")
            ? project.icon_url
            : null,
      }
      return Response.json(info, {
        headers: { "Cache-Control": "public, max-age=3600" },
      })
    } catch {
      return new Response(null, { status: 502 })
    }
  },
}
