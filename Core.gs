const VERSION='1.0.8';
const Q=[
[1,'Selection','Was administered exposure or dose adequately randomized?','HCT EA','5–7'],[2,'Selection','Was allocation to study groups adequately concealed?','HCT EA','7–9'],[3,'Selection','Were appropriate comparison groups selected?','Co CaCo CrSe','9–11'],[4,'Confounding','Did design or analysis account for important confounding and modifying variables?','Co CaCo CrSe CaS','11–15'],[5,'Performance','Were experimental conditions identical across study groups?','EA','15–16'],[6,'Performance','Were research personnel and human subjects blinded to study group during the study?','HCT EA','16–19'],[7,'Attrition/exclusion','Were outcome data complete without problematic attrition or exclusion?','HCT EA Co CaCo CrSe','19–22'],[8,'Detection','Can we be confident in exposure characterization?','HCT EA Co CaCo CrSe CaS','23–25'],[9,'Detection','Can we be confident in outcome assessment?','HCT EA Co CaCo CrSe CaS','25–29'],[10,'Selective reporting','Were all measured outcomes reported?','HCT EA Co CaCo CrSe CaS','30–31'],[11,'Other','Were other potential threats to internal validity absent?','HCT EA Co CaCo CrSe CaS','31–33']];
const RATINGS=['++','+','-','--','NR','N/A'];
const LABELS={'++':'Definitely low','+':'Probably low','-':'Probably high','--':'Definitely high','NR':'Probably high — not reported','N/A':'Not applicable'};
const CODE={'N/A':0,'++':1,'+':2,'NR':3,'-':4,'--':5};
const SEVERITY={'++':1,'+':2,'NR':3,'-':3,'--':4};
const DESIGNS={checklist:'All questions — reviewer determines applicability',HCT:'Human controlled trial',EA:'Experimental animal',Co:'Cohort',CaCo:'Case-control',CrSe:'Cross-sectional',CaS:'Case series/report',adapted:'Adapted (in vitro / ex vivo / other)'};
function uid(){return (typeof Utilities!=='undefined')?Utilities.getUuid():crypto.randomUUID();}
function now(){return new Date().toISOString();}
function clean(v,n=10000){return String(v??'').trim().slice(0,n);}
function check(ok,msg){if(!ok)throw Error(msg);}
function initial_(){return {studies:SEED.map(s=>({...s,outcomes:[]})),users:[],reviews:[],consensus:[],feedback:[],audit:[]};}
function applicable(o){return o.design==='checklist'||o.id==='study-appraisal'?Q.map(q=>q[0]):o.design==='adapted'?o.applicable:Q.filter(q=>q[2]&&q[3].split(' ').includes(o.design)).map(q=>q[0]);}
function audit(db,u,action,detail){db.audit.push({id:uid(),time:now(),actor:u.name,action,detail});}
function normalizeRatings(o,r,final){let out={};for(const q of Q){let n=q[0],v=r?.[n]||{},on=applicable(o).includes(n);if(!on){out[n]={rating:'N/A',evidence:'Not applicable to configured study design'};continue;}let rating=clean(v.rating,4),evidence=clean(v.evidence);check(!rating||RATINGS.includes(rating),'Invalid rating Q'+n);if(final){check(rating,'Rate Q'+n);check(evidence,'Provide justification / page for Q'+n);}out[n]={rating,evidence};}return out;}
function summarize(r){let values=Object.values(r||{}).map(x=>x.rating).filter(x=>SEVERITY[x]),domains={};for(const q of Q){let key=q[1];if(!domains[key])domains[key]=[];let v=r?.[q[0]]?.rating;if(SEVERITY[v])domains[key].push(v);}return {n:values.length,counts:Object.fromEntries(RATINGS.map(v=>[v,Object.values(r||{}).filter(x=>x.rating===v).length])),domains:Object.fromEntries(Object.entries(domains).map(([k,v])=>[k,{n:v.length,worst:v.length?Math.max(...v.map(x=>SEVERITY[x])):null,codes:v.length>1?v.map(x=>CODE[x]):[],sum:v.length>1?v.reduce((a,x)=>a+CODE[x],0):null}]))};}
const REVIEWER_COUNT=2, TEAM_COUNT=4;
function ensureTeam(db){
 const owner=db.users.find(x=>x.role==='admin');
 if(owner&&!owner.joinKey)owner.joinKey=uid();
 for(const x of db.users.filter(x=>x.role==='reviewer'))if(!x.track)x.track='advisory';
 while(db.users.filter(x=>x.role==='reviewer'&&x.active!==false).length<TEAM_COUNT)db.users.push({id:uid(),role:'reviewer',track:'advisory',token:'',name:'',active:true});
 const ids=db.users.filter(x=>x.role==='reviewer'&&x.track==='formal'&&x.active!==false).map(x=>x.id);
 for(const c of db.consensus)if(!c.reviewerIds||c.reviewerIds.length!==REVIEWER_COUNT||!ids.every(id=>c.reviewerIds.includes(id)))c.legacy=true;
}
function dispatch(db,token,action,p={}){
 ensureTeam(db);
 if(action==='register'){
  const owner=db.users.find(x=>x.role==='admin');
  check(owner&&owner.joinKey&&clean(p.join,200)===owner.joinKey,'Open the private reviewer registration link from your administrator.');
  const name=clean(p.name,100);check(name,'Enter your name');
  check(!db.users.some(x=>x.role==='reviewer'&&x.name&&x.name.toLowerCase()===name.toLowerCase()),'This name is registered already. Use your existing access code.');
  const u=db.users.find(x=>x.role==='reviewer'&&x.active!==false&&!x.name);check(u,'All four reviewer places are registered. Sign in with your existing access code.');
  u.token=uid();u.name=name;audit(db,u,'reviewer registered',u.id);return {name:u.name,role:u.role,track:u.track,id:u.id,code:u.token};
 }

 if(action==='login'){let code=clean(p.code,200),name=clean(p.name,100);let u=db.users.find(x=>x.token===code);check(code&&u,'Invalid access code');if(!u.name){check(name,'Enter your name');u.name=name;audit(db,u,'joined',u.id);}return {name:u.name,role:u.role,id:u.id};}
 let u=db.users.find(x=>token&&x.token===token&&x.name);check(u,'Sign in again');const admin=u.role==='admin';let s=db.studies.find(x=>x.id===p.studyId),o=s?.outcomes.find(x=>x.id===p.outcomeId);let target=()=>{check(s&&o,'Study or outcome not found');};
 let reviewerIds=db.users.filter(x=>x.role==='reviewer'&&x.track==='formal'&&x.active!==false).map(x=>x.id);
 let allSubmitted=(sid,oid)=>reviewerIds.length===REVIEWER_COUNT&&reviewerIds.every(id=>db.reviews.some(r=>r.studyId===sid&&r.outcomeId===oid&&r.userId===id&&r.status==='submitted'));
 let snapshot=()=>({user:{name:u.name,id:u.id,role:u.role,track:u.track},studies:db.studies,reviewers:db.users.filter(x=>x.role==='reviewer').map(x=>({id:x.id,name:x.name||'Unclaimed reviewer',active:x.active!==false,track:x.track})),reviews:db.reviews.filter(r=>r.userId===u.id||((admin||reviewerIds.includes(u.id))&&reviewerIds.includes(r.userId)&&allSubmitted(r.studyId,r.outcomeId))).map(r=>({...r})),advisoryArchive:admin?db.reviews.filter(r=>!reviewerIds.includes(r.userId)&&db.users.some(x=>x.id===r.userId&&x.track==='advisory')):[],progress:db.reviews.filter(r=>admin||r.userId===u.id||reviewerIds.includes(r.userId)).map(({studyId,outcomeId,userId,status})=>({studyId,outcomeId,userId,status})),consensus:db.consensus.filter(c=>!c.legacy&&allSubmitted(c.studyId,c.outcomeId)),feedback:db.feedback,audit:admin?db.audit:[]});
 if(action==='state')return snapshot();
 if(action==='assignFormal'){check(admin,'Administrator required');let x=db.users.find(x=>x.id===p.id&&x.role==='reviewer'&&x.name&&x.active!==false);check(x,'Registered reviewer required');check(x.track!=='formal'&&reviewerIds.length<REVIEWER_COUNT,'Two formal appraiser places only');x.track='formal';audit(db,u,'formal appraiser assigned',x.name);}
 else if(action==='importRegister'){
  check(admin,'Administrator required');
  check(Array.isArray(p.records)&&p.records.length>0&&p.records.length<=2000,'Select a valid study register (1–2000 records)');
  const incoming=p.records.map(r=>{
   check(r&&typeof r==='object','Invalid study record');
   const id=clean(r.id,100),title=clean(r.title,1000),status=clean(r.status,20);
   check(/^[A-Za-z0-9_-]{1,100}$/.test(id)&&title,'Invalid study ID or title');
   check(['included','pending','excluded','archived'].includes(status),'Invalid status for '+id);
   return {id,title,status,doi:clean(r.doi,300),author:clean(r.author,300),model:clean(r.model,200),designText:clean(r.designText,300),outcomeHint:clean(r.outcomeHint,300),source:clean(r.source,500),reason:clean(r.reason,1000),outcomes:[]};
  });
  check(new Set(incoming.map(r=>r.id)).size===incoming.length,'The imported file contains duplicate study IDs');
  const existing=new Map(db.studies.map(r=>[r.id,r]));
  for(const r of incoming){const old=existing.get(r.id);check(!old||old.title===r.title,'Study ID conflict: '+r.id+' — nothing imported');}
  let added=0;for(const r of incoming){if(!existing.has(r.id)){db.studies.push(r);added++;}}
  audit(db,u,'Study register imported',added+' added; '+(incoming.length-added)+' existing IDs preserved; original eligibility labels retained for verification');
 }
 else if(action==='study'){check(admin,'Administrator required');let title=clean(p.title,1000);check(title,'Title required');let item={id:uid(),title,author:clean(p.author,300),doi:clean(p.doi,300),model:clean(p.model,200),designText:clean(p.designText,300),outcomeHint:'',status:'pending',reason:'Manually added',source:'Manual entry',outcomes:[]};db.studies.push(item);audit(db,u,'study added',item.id);}
 else if(action==='status'){check(admin&&s,'Administrator and study required');check(['included','excluded','pending','archived'].includes(p.status),'Invalid status');check(clean(p.reason),'Reason required');let old=s.status;s.status=p.status;s.reason=clean(p.reason);audit(db,u,'eligibility changed',s.id+': '+old+' → '+s.status+'; '+s.reason);}
 else if(action==='outcome'||action==='startAppraisal'){check(s&&(admin||u.role==='reviewer'),'Reviewer or administrator and study required');check(s.status==='included','Include study first');let primary=action==='startAppraisal';let title=primary?'Study appraisal':clean(p.title,300);check(title,'Scope reference required only for a separate appraisal');let existing=s.outcomes.find(x=>primary?x.id==='study-appraisal':x.title.toLowerCase()===title.toLowerCase());if(existing)return snapshot();let item={id:primary?'study-appraisal':uid(),title,design:'checklist',applicable:Q.map(q=>q[0]),rationale:'Reviewer determines question applicability from the study and OHAT guidance.',version:VERSION,configuredBy:u.name,configuredAt:now()};s.outcomes.push(item);audit(db,u,'appraisal configured',s.id+' '+item.id);}
 else if(action==='save'){target();check(!admin&&s.status==='included','Only reviewers can assess included studies');let r=db.reviews.find(x=>x.studyId===s.id&&x.outcomeId===o.id&&x.userId===u.id);check(!r||r.status!=='submitted','Submitted assessment is locked');let final=p.submit===true;let ratings=normalizeRatings(o,p.ratings,final);if(!r){r={id:uid(),studyId:s.id,outcomeId:o.id,userId:u.id,name:u.name};db.reviews.push(r);}Object.assign(r,{ratings,status:final?'submitted':'draft',updated:now(),version:VERSION,comment:clean(p.comment)});if(final)audit(db,u,'assessment submitted',s.id+' '+o.id);}
 else if(action==='consensus'){target();check(admin||reviewerIds.includes(u.id),'Only formal appraisers or administrator may resolve consensus');check(allSubmitted(s.id,o.id),'Both formal independent submissions are required');check(s.status==='included','Study must be included');let rev=db.reviews.filter(r=>r.studyId===s.id&&r.outcomeId===o.id&&reviewerIds.includes(r.userId));let ratings=normalizeRatings(o,p.ratings,true);for(let n of applicable(o)){let distinct=new Set(rev.map(r=>r.ratings[n].rating));if(distinct.size>1)check(clean(ratings[n].evidence),'Explain disagreement Q'+n);}let old=db.consensus.find(x=>!x.legacy&&x.studyId===s.id&&x.outcomeId===o.id);check(!old,'Consensus already finalized');db.consensus.push({id:uid(),studyId:s.id,outcomeId:o.id,ratings,comment:clean(p.comment),author:u.name,time:now(),version:VERSION,reviewerIds:[...reviewerIds]});audit(db,u,'consensus finalized',s.id+' '+o.id);}
 else if(action==='feedback'){let message=clean(p.message);check(message,'Enter feedback');db.feedback.push({id:uid(),author:u.name,time:now(),version:VERSION,page:clean(p.page,100),category:clean(p.category,100),priority:clean(p.priority,30),message,status:'Open',resolution:''});}
 else if(action==='feedbackStatus'){check(admin,'Administrator required');let f=db.feedback.find(x=>x.id===p.id);check(f&&['Open','In progress','Resolved','Deferred'].includes(p.status),'Invalid feedback status');f.status=p.status;f.resolution=clean(p.resolution);audit(db,u,'feedback updated',f.id+' '+f.status);}
 else throw Error('Unknown action');return snapshot();
}
