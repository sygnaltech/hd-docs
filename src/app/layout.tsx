import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { getPageMap } from 'nextra/page-map'
import Image from 'next/image'
import 'nextra-theme-docs/style.css'
import './globals.css'

export const metadata = {
  title: {
    template: '%s - Sygnal HD',
    default: 'Sygnal HD Documentation'
  },
  description:
    'Official documentation for Sygnal HD, the VS Code extension for the HD documentation format.'
}

export default async function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  const navbar = (
    <Navbar
      logo={
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <Image src="/logo.png" alt="Sygnal HD logo" width={28} height={28} unoptimized />
          <strong>Sygnal HD</strong>
        </span>
      }
    />
  )
  const pageMap = await getPageMap()

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Layout
          navbar={navbar}
          footer={
            <Footer>
              &copy; {new Date().getFullYear()} Sygnal &middot; Sygnal HD Documentation
            </Footer>
          }
          editLink="Suggest edits on GitHub"
          docsRepositoryBase="https://github.com/sygnaltech/hd-docs"
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
          toc={{ backToTop: true }}
          pageMap={pageMap}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
