import './globals.css'
export const metadata = { title: 'Mood Board', description: 'Collect and arrange visual inspiration' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <html lang="en"><body>{children}</body></html>
}
