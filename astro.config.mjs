import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"
import solidJs from "@astrojs/solid-js"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://www.fuentes.it.com",
  output: "static",
  integrations: [
    mdx(),
    sitemap(),
    solidJs(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})