import { useState } from 'react'

export default function Premium(){
  const [email, setEmail] = useState('user@example.com')
  const [message, setMessage] = useState('')

  const handleSubscribe = async () => {
    setMessage('Initializing payment...')
    try{
      const res = await fetch('/api/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, amount: 5000 })
      })
      const data = await res.json()
      if(data.status && data.data && data.data.authorization_url){
        window.location.href = data.data.authorization_url
      } else {
        setMessage('Payment initiation failed: ' + (data.message || JSON.stringify(data)))
      }
    }catch(err){
      setMessage('Error: ' + err.message)
    }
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
          <h2>Premium Content</h2>
          <p>This area is for subscribers only. Click subscribe to test Paystack flow.</p>
          <div style={{marginTop:12}}>
            <label>Email:</label><br/>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} style={{padding:8,width:'100%',marginTop:6}} />
            <button onClick={handleSubscribe} style={{marginTop:12,padding:'8px 12px',background:'#0ea5e9',color:'#fff',border:'none',borderRadius:6}}>Subscribe (Test)</button>
            {message && <p style={{marginTop:8}}>{message}</p>}
          </div>
        </div>
      </main>
    </div>
  )
}