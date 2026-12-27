/* M06: only a confirmed JSON response counts as a successful submission. */
(function(root){
  'use strict';
  function validEndpoint(url){
    try{const u=new URL(url);return u.origin==='https://script.google.com'&&/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(u.pathname)&&!u.search&&!u.hash&&!u.username&&!u.password}catch{return false}
  }
  function live(config){return config.demo===false&&validEndpoint(config.appsScriptUrl)}
  function requestId(){if(root.crypto.randomUUID)return root.crypto.randomUUID();const bytes=root.crypto.getRandomValues(new Uint8Array(16));bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;const h=[...bytes].map(b=>b.toString(16).padStart(2,'0')).join('');return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')}
  async function send(config,lead,id,fetcher=root.fetch){
    if(!live(config))throw new Error('not_configured');
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
    try{
      const response=await fetcher(config.appsScriptUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({requestId:id,...lead}),signal:controller.signal,redirect:'follow',credentials:'omit'});
      if(!response.ok)throw new Error('unconfirmed');
      const body=await response.json();
      if(body.ok!==true||body.requestId!==id){const error=new Error('unconfirmed');if(body.code==='RATE_LIMIT')error.code=body.code;throw error;}
      return body;
    }finally{clearTimeout(timer)}
  }
  root.LadoTransport={validEndpoint,live,requestId,send};
})(typeof window!=='undefined'?window:globalThis);
