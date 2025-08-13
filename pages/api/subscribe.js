// Simple endpoint placeholder for creating subscriptions via Paystack
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  const {email,plan,ref} = req.body||{};
  if(!email || !plan) return res.status(400).json({error:'email and plan required'});
  const PAYSTACK_SECRET = process.env.PAYSTACK_SECRET_KEY || '';
  if(!PAYSTACK_SECRET) return res.status(500).json({error:'PAYSTACK_SECRET_KEY not set in env'});
  // Here you'd call Paystack APIs to create a subscription or initialize transaction.
  // We return a placeholder response so UI can be tested; enable Paystack key and fill in the API calls.
  return res.json({ok:true,message:'Subscription endpoint placeholder. Add Paystack integration.'});
}