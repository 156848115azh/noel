const modes=['tree','float','heart','galaxy']
const colors=['primary','accent','box1','box2','bellColor']
export function sanitizeWish(value) {
  if(!value || value.v!==1 || typeof value.name!=='string' || typeof value.message!=='string')return null
  const settings={}
  const source=value.settings||{}
  for(const key of colors)if(/^#[0-9a-f]{6}$/i.test(source[key]))settings[key]=source[key]
  for(const [key,min,max] of [['particles',1000,10000],['boxes',0,600],['bells',0,600],['snow',0,2]]){
    if(Number.isFinite(source[key]))settings[key]=key==='snow'?Math.max(min,Math.min(max,source[key])):Math.round(Math.max(min,Math.min(max,source[key])))
  }
  for(const key of ['meteors','fireworks','rotate'])if(typeof source[key]==='boolean')settings[key]=source[key]
  if(['classic','ice','rose','mint'].includes(source.theme))settings.theme=source.theme
  return {name:value.name.slice(0,24),message:value.message.slice(0,60),mode:modes.includes(value.mode)?value.mode:'tree',settings}
}
export function readWish(hash) {
  try {
    if(!hash.startsWith('#wish=')||hash.length>6000)return null
    const encoded=hash.slice(6).replace(/-/g,'+').replace(/_/g,'/')
    return sanitizeWish(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)))))
  }catch{return null}
}
export function createWishLink(value) {
  const payload=sanitizeWish({v:1,...value})
  if(!payload)throw new Error('invalid')
  const bytes=new TextEncoder().encode(JSON.stringify({v:1,...payload}))
  const encoded=btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
  const url=new URL(location.pathname,location.origin)
  url.hash='wish='+encoded
  return url.href
}
