export default function Free(){
  return (
    <div>
      <header className="header">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <img src="/logo_jaguar.png" alt="logo" className="logo" />
          <h1 style={{margin:0}}>KING_S_BALFX</h1>
        </div>
        <nav className="nav">
          <a href="/">Home</a>
          <a href="/free">Free</a>
          <a href="/premium">Premium</a>
          <a href="/admin">Admin</a>
        </nav>
      </header>
      <main className="container">
        <div className="card">
          <h2>Free Mentorship</h2>
          <p>Sample lessons and demos available publicly.</p>
          <video controls className="video">
            <source src="/sample.mp4" type="video/mp4" />
          </video>
        </div>
      </main>
    </div>
  )
}