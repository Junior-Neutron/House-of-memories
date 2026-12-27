const db=supabase.createClient('https://qxfzzlyhkuvrzqwnxtdy.supabase.co','sb_publishable_LXOhe9C2jZDPg7Bfb5pAFQ_SI2bgFXW',{auth:{storageKey:'hom'}});
const $=s=>document.querySelector(s);
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k.filter(Boolean));return e};
const ok=r=>{if(r.error){alert(r.error.message);throw r.error}return r.data};
async function load(){
 const s=ok(await db.from('hom_sections').select().order('created_at'));
 const i=ok(await db.from('hom_items').select().order('taken',{ascending:false,nullsFirst:false}).order('created_at'));
 const c=ok(await db.from('hom_settings').select().single());
 const paths=i.map(x=>x.path).concat(c.song_path).filter(Boolean),u={};
 if(paths.length)ok(await db.storage.from('hom').createSignedUrls(paths,86400)).forEach(x=>u[x.path]=x.signedUrl);
 return{s,i,c,u}}
