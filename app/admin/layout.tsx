import "../globals.css";

export const metadata = {
  title: 'Aquapoverka Admin Dashboard',
  description: 'Административная панель',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className="bg-slate-200">
      <h2>Admin dashboard</h2>
        <div>
          {children}
        </div>
        
      </body>
    </html>
  )
}
