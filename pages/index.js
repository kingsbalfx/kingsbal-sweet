import Head from 'next/head'
import Link from 'next/link'

export default function Home(){{
  return (
    <div>
      <Head><title>KING_S_BALFX - Home</title></Head>
      <header className="header">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <img src="/logo_jaguar.png" alt="logo" className="logo" />
          <h1 style={{margin:0}}>KING_S_BALFX</h1>
        </div>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/free">Free</Link>
          <Link href="/premium">Premium</Link>
          <Link href="/admin">Admin</Link>
        </nav>
      </header>
      <main className="container" style={{paddingTop:24}}>
        <div className="card">
          <h2>Welcome to KING_S_BALFX</h2>
          <p>Merged design, rebuilt in Next.js for smooth Vercel deployment.</p>
        </div>
        <div style={{height:20}}></div>
        <div className="card">
          <h3>Preview sample video</h3>
          <p>Replace <code>/public/sample.mp4</code> with your real sample video.</p>
          <video controls className="video">
            <source src="/sample.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </main>
      <footer className="footer">© KING_S_BALFX</footer>
    </div>
  )
}}