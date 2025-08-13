export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try{
    const { email, amount } = req.body
    if(!email || !amount) return res.status(400).json({ error: 'email and amount required' })

    const PAYSTACK_SECRET = process.env.PAYSTACK_SECRET_KEY
    if(!PAYSTACK_SECRET) return res.status(500).json({ error: 'PAYSTACK_SECRET_KEY not set in env' })

    const resp = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${PAYSTACK_SECRET}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, amount: amount * 100 })
    })

    const data = await resp.json()
    return res.status(resp.status).json(data)
  }catch(err){
    return res.status(500).json({ error: err.message })
  }
}