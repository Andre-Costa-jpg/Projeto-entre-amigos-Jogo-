import { useEffect, useState } from 'react';
export function SheetTabs() {
  const [visible, setVisible] = useState(false);
  const [tab, setTab] = useState('all');
  useEffect(() => {
    const host=document.getElementById('main'); if(!host) return;
    const sync=()=>{ const open=!!host.querySelector('[data-character-sheet]'); setVisible(open); if(!open) setTab('all'); };
    sync(); const observer=new MutationObserver(sync);observer.observe(host,{childList:true});return()=>observer.disconnect();
  },[]);
  useEffect(()=>{ const host=document.getElementById('main'); if(host) host.dataset['sheetView']=tab; },[tab]);
  if(!visible) return null;
  return <div className="sheet-tabs" role="tablist" aria-label="Seções da ficha">{[['all','Ficha completa'],['attributes','Atributos & perícias'],['health','Saúde & condição'],['story','Habilidades & história'],['inventory','Itens & anotações']].map(([key,label])=><button key={key} role="tab" aria-selected={tab===key} onClick={()=>setTab(key??'all')}>{label}</button>)}</div>;
}
