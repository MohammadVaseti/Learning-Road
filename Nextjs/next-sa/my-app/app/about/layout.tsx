export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <h1>about layout</h1>
        {children}

        <footer className="bg-blue-500">footer</footer>
      </body>
    </html>
  );
}
