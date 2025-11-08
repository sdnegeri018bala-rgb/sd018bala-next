
let store = {}; // In-memory store (resets on cold start). For production use DB.
export default function handler(req,res){
  if(req.method === 'GET'){
    return res.status(200).json(store);
  } else if(req.method === 'POST'){
    const { date, entries } = req.body;
    if(!date || !entries) return res.status(400).json({error:'Missing'});
    store[date] = entries;
    return res.status(200).json({ok:true});
  } else return res.status(405).end();
}
