import { afterEach, describe, expect, it, vi } from "vitest"
import worker from "./worker"

const request = (id: string, method = "GET") =>
  new Request("https://example.com/api/project/" + id, { method })
afterEach(() => vi.unstubAllGlobals())

describe("Modrinth lookup", () => {
  it("requests only the project ID and returns display fields", async () => {
    const fetchProject = vi.fn().mockResolvedValue(
      Response.json({
        id: "AANobbMI",
        title: "Sodium",
        description: "Rendering engine",
        icon_url: "https://cdn.modrinth.com/data/AANobbMI/icon.png",
        other: "unneeded",
      }),
    )
    vi.stubGlobal("fetch", fetchProject)
    const response = await worker.fetch(request("AANobbMI"))
    expect(await response.json()).toEqual({
      title: "Sodium",
      description: "Rendering engine",
      icon: "https://cdn.modrinth.com/data/AANobbMI/icon.png",
    })
    expect(fetchProject).toHaveBeenCalledWith(
      "https://api.modrinth.com/v2/project/AANobbMI",
      expect.objectContaining({
        redirect: "manual",
        headers: {
          "User-Agent": expect.stringContaining("mrpack-diff-viewer"),
        },
      }),
    )
  })
  it("rejects unexpected paths and methods before fetching", async () => {
    const upstream = vi.fn()
    vi.stubGlobal("fetch", upstream)
    expect((await worker.fetch(request("anything/extra"))).status).toBe(404)
    expect((await worker.fetch(request("AANobbMI", "POST"))).status).toBe(405)
    expect(upstream).not.toHaveBeenCalled()
  })
  it("handles a missing project and rejects off-site icons", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(new Response(null, { status: 404 }))
        .mockResolvedValueOnce(
          Response.json({
            id: "AANobbMI",
            title: "Sodium",
            icon_url: "https://other.example/icon",
          }),
        ),
    )
    expect((await worker.fetch(request("AANobbMI"))).status).toBe(404)
    expect(
      await (await worker.fetch(request("AANobbMI"))).json(),
    ).toMatchObject({ icon: null })
  })
})
