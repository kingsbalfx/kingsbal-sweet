import fs from 'fs';
import path from 'path';

function loadSettings(){
  const p = path.join(process.cwd(),'data','admin-settings.json');
  try{ return JSON.parse(fs.readFileSync(p)); }catch(e){ return {adminPassword:'changeme'}; }
}
function saveSettings(obj){
  const p = path.join(process.cwd(),'data','admin-settings.json');
  fs.writeFileSync(p, JSON.stringify(obj,null,2));
}

export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  const {password,cmd} = req.body||{};
  const envPass = process.env.ADMIN_PASSWORD;
  const settings = loadSettings();
  const realPass = envPass || settings.adminPassword || 'changeme';
  if(password !== realPass) return res.status(401).json({error:'invalid password'});
  if(!cmd) return res.status(400).json({error:'cmd required'});
  const lc = cmd.toLowerCase();
  // update mailchimp key
  if(lc.startsWith('update mailchimp key to ')){
    const key = cmd.slice('update mailchimp key to '.length).trim();
    settings.mailchimpApiKey = key; saveSettings(settings);
    return res.json({ok:true,updated:'mailchimpApiKey'});
  }
  if(lc.startsWith('update mailchimp list to ')){
    const id = cmd.slice('update mailchimp list to '.length).trim();
    settings.mailchimpListId = id; saveSettings(settings);
    return res.json({ok:true,updated:'mailchimpListId'});
  }
  if(lc.startsWith('update admin password to ')){
    const pnew = cmd.slice('update admin password to '.length).trim();
    settings.adminPassword = pnew; saveSettings(settings);
    return res.json({ok:true,updated:'adminPassword'});
  }
  if(lc.startsWith('list subscribers')){
    const subsPath = path.join(process.cwd(),'data','subscribers.json');
    let subs = [];
    try{ subs = JSON.parse(fs.readFileSync(subsPath)); }catch(e){ subs = []; }
    return res.json({ok:true,subscribers:subs});
  }
  if(lc.startsWith('send email to all')){
    // parse: send email to all "Subject" "Body"
    const m = cmd.match(/send email to all\s+"([^"]+)"\s+"([^"]+)"/i);
    if(!m) return res.status(400).json({error:'invalid format. Use: send email to all \"Subject\" \"Body\"'});
    const subject = m[1], body = m[2];
    // Attempt Mailchimp broadcast if keys available in env or settings
    const mcKey = process.env.MAILCHIMP_API_KEY || settings.mailchimpApiKey || '';
    const mcList = process.env.MAILCHIMP_LIST_ID || settings.mailchimpListId || '';
    if(!mcKey || !mcList) return res.status(400).json({error:'mailchimp not configured'});
    // Here you would call Mailchimp API to create and send campaign.
    return res.json({ok:true,message:'Mailchimp broadcast placeholder (implement with API keys)'});
  }
  if(lc.startsWith('create paystack plan')){
    // format: create paystack plan <name> <amount>
    const parts = cmd.split(' ');
    if(parts.length<4) return res.status(400).json({error:'usage: create paystack plan <name> <amount>'});
    const amount = parts.pop();
    const name = parts.slice(3).join(' ');
    // Placeholder: create Paystack plan with secret key
    const payKey = process.env.PAYSTACK_SECRET_KEY || '';
    if(!payKey) return res.status(400).json({error:'PAYSTACK_SECRET_KEY not set'});
    return res.json({ok:true,message:'Paystack plan creation placeholder. Add API call in handler.'});
  }
  return res.status(400).json({error:'unknown command'});
}