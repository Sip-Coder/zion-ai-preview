import {CHANNEL_PREFIX,STORAGE_PREFIX,demoProjects,ensureFeed,esc,fmtTime,getSpace,normalizeCode,setupTheme} from './common.js?v=3';
setupTheme();
const $=s=>document.querySelector(s),params=new URLSearchParams(location.search),viewer=params.get('viewer')?.trim()||'Guest';
let project=null,mode='',channel=null;
function base64urlBytes(value){const base=value.replace(/-/g,'+').replace(/_/g,'/'),binary=atob(base+'='.repeat((4-base.length%4)%4));return Uint8Array.from(binary,c=>c.charCodeAt(0))}
async function decodeSnapshot(value){const [kind,data]=value.split('.',2);if(!data||!['z','j'].includes(kind))throw new Error('Unknown snapshot format');let bytes=base64urlBytes(data);if(kind==='z'){if(!('DecompressionStream'in window))throw new Error('This browser cannot open compressed snapshots.');const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));bytes=new Uint8Array(await new Response(stream).arrayBuffer())}return JSON.parse(new TextDecoder().decode(bytes))}
function sameParty(party){const clean=value=>String(value||'').toLocaleLowerCase().trim(),needle=clean(viewer),aliases=new Set([needle]);for(const entry of project?.parties||[]){if(typeof entry==='string')continue;if([entry.name,entry.org].some(x=>clean(x)===needle)){aliases.add(clean(entry.name));aliases.add(clean(entry.org))}}return aliases.has(clean(party))}
function openRequest(item){return item.awaitingInput&&!item.awaitingInput.resolved}
function card(item,hero=false){const mine=openRequest(item)&&sameParty(item.awaitingInput.party),request=openRequest(item),due=request&&item.awaitingInput.due?` · due ${new Date(`${item.awaitingInput.due}T00:00:00`).toLocaleDateString([],{month:'short',day:'numeric'})}`:'';return `<article class="feed-card ${hero?'feed-hero':''} ${request?'awaiting':''} ${mine?'mine':''}">${hero?'<span class="top-story-label">Top story</span>':''}${mine?'<span class="input-needed-badge">Your input needed</span>':''}<div class="feed-kicker"><span>${esc(item.source||item.type)}</span><time>${fmtTime(item.at)}</time></div><h3>${esc(item.headline)}</h3>${item.body?`<p>${esc(item.body)}</p>`:''}${request?`<div class="input-request"><strong>Awaiting input from ${esc(item.awaitingInput.party)}</strong><span>${esc(item.awaitingInput.ask||'Input requested')}${due}</span></div>`:''}<footer>${esc(item.author)} · ${esc(item.authorRole||'Human')}</footer></article>`}
function partyText(parties){return (parties||[]).map(p=>typeof p==='string'?p:(p.org||p.name)).filter(Boolean).join(' × ')}
function render(){const feed=[...ensureFeed(project)].sort((a,b)=>b.at-a.at),requests=feed.filter(openRequest),mine=requests.filter(x=>sameParty(x.awaitingInput.party));document.title=`${project.name} — Read-only feed`;$('#readonlyTitle').textContent=project.name;$('#readonlyParties').textContent=partyText(project.parties);$('#readonlyBanner').textContent=`Read-only view · You’re viewing as ${viewer}`;$('#updateTotal').textContent=feed.length;$('#fileTotal').textContent=mode==='live'?(project.files?.length||0):feed.filter(x=>x.source==='folder').length;$('#requestTotal').textContent=requests.length;$('#viewerRequests').classList.toggle('hidden',!mine.length);$('#viewerRequestTitle').textContent=`Awaiting input from ${viewer}`;$('#viewerRequestList').innerHTML=mine.map(x=>`<article><strong>${esc(x.headline)}</strong><p>${esc(x.awaitingInput.ask||'Input requested')}</p>${x.awaitingInput.due?`<small>Due ${new Date(`${x.awaitingInput.due}T00:00:00`).toLocaleDateString()}</small>`:''}</article>`).join('');$('#readonlyTop').innerHTML=feed[0]?card(feed[0],true):'<div class="empty-state"><h3>No updates yet.</h3></div>';$('#readonlyLatest').innerHTML=feed.slice(1).map(x=>card(x)).join('');$('#readonlyApp').classList.remove('hidden')}
function fail(message){$('#feedErrorText').textContent=message;$('#feedError').classList.remove('hidden')}
async function start(){
  try{
    const snap=new URLSearchParams(location.hash.slice(1)).get('snap'),demo=params.get('demo'),code=normalizeCode(params.get('code'));
    if(snap){
      project=await decodeSnapshot(snap);mode='snapshot';
      $('#snapshotLabel').textContent=`Snapshot as of ${new Date(project.snapshotAt||Date.now()).toLocaleString()}`;
      $('#snapshotLabel').classList.remove('hidden');
    }else if(demo){
      project=demoProjects().find(x=>x.id===demo);mode='demo';
      if(!project)throw new Error('That demo project does not exist.');
      $('#snapshotLabel').textContent='Demo project · mocked sample content';$('#snapshotLabel').classList.remove('hidden');
    }else if(code){
      project=getSpace(code);mode='live';
      if(!project)throw new Error('This live link only works where the project is stored in this browser.');
      try{
        channel=new BroadcastChannel(CHANNEL_PREFIX+code);
        channel.onmessage=e=>{if(e.data.type==='refresh'){project=getSpace(code)||project;render()}};
      }catch{}
      addEventListener('storage',e=>{if(e.key===STORAGE_PREFIX+code){project=getSpace(code)||project;render()}});
    }else throw new Error('No project was specified in this link.');
    render();
  }catch(error){fail(error.message||'The link could not be opened.')}
}
start();
