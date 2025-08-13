import { useEffect, useState } from 'react'

export default function Admin(){
  const [subs, setSubs] = useState([])

  useEffect(()=>{
    try{
      const s = JSON.parse(localStorage.getItem('kingsb_subscribers') || '[]')
      setSubs(s)
    }catch(e){ setSubs([]) }
  },[])

  const exportCsv = ()=>{
    const header = ['email','plan','date'].join(',') + '\n'
    const rows = subs.map(s=> [s.email,s.plan,s.date].join(',')).join('\n')
    const blob = new Blob([header+rows], { type:'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'subscribers.csv'; a.click(); URL.revokeObjectURL(url)
  }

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
          <h2>Admin Dashboard</h2>
          <p>Mock subscribers stored in browser localStorage.</p>
          <div style={{marginTop:12}}>
            <button onClick={exportCsv} style={{padding:'8px 12px',background:'#16a34a',color:'#fff',border:'none',borderRadius:6}}>Export CSV</button>
          </div>
          <div style={{marginTop:12}}>
            {subs.length===0 ? <p>No subscribers found. Simulate one via the Premium page.</p> : (
              <table style={{width:'100%',borderCollapse:'collapse'}}>
                <thead><tr><th style={{textAlign:'left'}}>Email</th><th style={{textAlign:'left'}}>Plan</th><th style={{textAlign:'left'}}>Date</th></tr></thead>
                <tbody>{subs.map((s,i)=>(<tr key={i}><td>{s.email}</td><td>{s.plan}</td><td>{s.date}</td></tr>))}</tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}