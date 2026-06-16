import nextra from 'nextra'

const withNextra = nextra({
  latex: true,
  search: {
    codeblocks: true
  },
  mdxOptions: {
    rehypePlugins: []
  }
})

// Required when @sygnal/nextra-docs-engine is installed as a `file:` dep.
// npm symlinks the engine source; without this, webpack resolves the engine's
// imports from the engine's real path and can't find peer deps (nextra,
// nextra-theme-docs, etc.) that live in THIS project's node_modules.
const useSymlinkedResolution = (config) => {
  config.resolve = config.resolve ?? {}
  config.resolve.symlinks = false
  return config
}

export default withNextra({
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true
  },
  transpilePackages: ['@theguild/remark-mermaid'],
  webpack: useSymlinkedResolution
})
