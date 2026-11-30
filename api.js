const ENDPOINT = 'https://script.google.com/macros/s/AKfycbz5FWa7SlmhZ6BfLWxUzZ-DgB_5KgeEdbW7SruKGQYfTKG77aQZw9J_ezv7QufOEnwsyQ/exec';
export function randomToken(){return Array.from(crypto.getRandomValues(new Uint8Array(32)), b=>b.toString(16).padStart(2,'0')).join('');}
export async function api(action, data={}){
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),25000);
  try{
    const response=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...data,action}),credentials:'omit',cache:'no-store',redirect:'follow',referrerPolicy:'no-referrer',signal:controller.signal});
    if(!response.ok)throw new Error('HTTP '+response.status);
    const json=await response.json();if(!json||typeof json.ok!=='boolean')throw new Error('Respuesta inesperada');return json;
  }finally{clearTimeout(timer);}
}
