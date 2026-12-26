import { renderToStaticMarkup } from 'react-dom/server';
export interface SheetSections { identity: string; attributes: string; health: string; abilities: string; story: string; inventory: string; save: string }
function SheetSection({ section, content }: { section: string; content: string }) { return <div data-sheet-section={section} style={{ minWidth: 0 }} dangerouslySetInnerHTML={{ __html: content }}/>; }
function SheetLayout({ identity, attributes, health, abilities, story, inventory, save }: SheetSections) {
  return <div data-character-sheet="true"><div dangerouslySetInnerHTML={{ __html: identity }}/><div className="g"><SheetSection section="attributes" content={attributes}/><SheetSection section="health" content={health}/><SheetSection section="story" content={abilities+story}/><SheetSection section="inventory" content={inventory}/></div><div dangerouslySetInnerHTML={{ __html: save }}/></div>;
}
export function renderSheet(sections: SheetSections) { return renderToStaticMarkup(<SheetLayout {...sections}/>); }
