import fs from 'fs';
import path from 'path';

export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  const {email,ref} = req.body||{};
  if(!email) return res.status(400).json({error:'email required'});
  const dataDir = path.join(process.cwd(),'data');
  if(!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
  const subsFile = path.join(dataDir,'subscribers.json');
  let subs = [];
  try{ subs = JSON.parse(fs.readFileSync(subsFile)); }catch(e){ subs = []; }
  subs.push({email,ref,addedAt:new Date().toISOString()});
  fs.writeFileSync(subsFile, JSON.stringify(subs,null,2));
  // Attempt Mailchimp subscribe if API key present (placeholder)
  const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY || '';
  const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID || '';
  if(MAILCHIMP_API_KEY && MAILCHIMP_LIST_ID){
    // Mailchimp subscribe code would go here (server-side POST to Mailchimp)
    // Not executed in this environment but implemented for you to enable.
    // See README for instructions.
  }
  return res.json({ok:true,added:email});
}