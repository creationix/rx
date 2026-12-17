import { expect, test } from "bun:test"
import { encode, open, stringify } from "./index.ts"

test("the format site's worked examples match the library", async () => {
  const html = await Bun.file(new URL("site/index.html", import.meta.url)).text()
  const tape = Array.from(html.matchAll(/<button data-part="[^"]+" aria-pressed="[^"]+">([^<]+)<\/button>/g), m => m[1]).join("")
  expect(tape).toBe(stringify(["Mars", "Earth", "Mars"]))
  const bytes = encode({ "/": "home.html", "/notes": "journal.html" })
  expect((open(bytes) as Record<string, string>)["/notes"]).toBe("journal.html")
})
