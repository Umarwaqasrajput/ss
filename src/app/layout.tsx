export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>Stylish Agency Project</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>

        <main>{children}</main>

        <footer>
          © 2025 Stylish Agency Project | All Rights Reserved
        </footer>
      </body>
    </html>
  )
}
