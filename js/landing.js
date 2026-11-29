import {AGENTS,baseSpace,createDemo,getSpace,makeCode,normalizeCode,participant,saveSpace,setupTheme} from './common.js?v=1';
setupTheme();
const $=s=>document.querySelector(s);
const createTab=$('#createTab'),joinTab=$('#joinTab'),createPanel=$('#createPanel'),joinPanel=$('#joinPanel');
function tab(which){const create=which==='create';createTab.setAttribute('aria-selected',create);joinTab.setAttribute('aria-selected',!create);createPanel.classList.toggle('hidden',!create);joinPanel.classList.toggle('hidden',create);(create?$('#spaceName'):$('#joinCode')).focus()}
createTab.addEventListener('click',()=>tab('create'));joinTab.addEventListener('click',()=>tab('join'));
function wireAgent(selectId,inputId){const select=$(selectId),input=$(inputId),wrap=input.closest('.custom-agent');select.addEventListener('change',()=>{wrap.classList.toggle('hidden',select.value!=='Other');input.required=select.value==='Other'});return()=>select.value==='Other'?input.value.trim():select.value}
const createAgent=wireAgent('#createAgent','#createCustomAgent'),joinAgent=wireAgent('#joinAgent','#joinCustomAgent');
function openSpace(code,personId){sessionStorage.setItem(`tandem:me:${code}`,personId);location.href=`space.html?code=${encodeURIComponent(code)}`}
createPanel.addEventListener('submit',e=>{e.preventDefault();let code;do{code=makeCode()}while(getSpace(code));const space=baseSpace({code,name:$('#spaceName').value.trim(),creator:$('#createName').value.trim(),org:$('#createOrg').value.trim(),agent:createAgent()});saveSpace(space);openSpace(code,space.parties[0].human.id)});
joinPanel.addEventListener('submit',e=>{e.preventDefault();const code=normalizeCode($('#joinCode').value),space=getSpace(code),error=$('#joinError');if(!space){error.textContent='We couldn’t find that invite code in this browser.';error.classList.remove('hidden');return}if(space.parties[1]){error.textContent='This space already has two parties. Open it from the same browser session instead.';error.classList.remove('hidden');return}space.parties[1]=participant($('#joinName').value.trim(),$('#joinOrg').value.trim(),joinAgent(),'B');space.activities.unshift({id:`act-${Date.now()}`,type:'join',text:`${space.parties[1].human.name} and ${space.parties[1].agent.name} joined`,at:Date.now()});saveSpace(space);openSpace(code,space.parties[1].human.id)});
$('#joinCode').addEventListener('input',e=>e.target.value=normalizeCode(e.target.value));
$('#demoButton').addEventListener('click',()=>{const space=createDemo();openSpace(space.code,space.parties[0].human.id)});
