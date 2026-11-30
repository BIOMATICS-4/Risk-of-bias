// Owner-only Google Sheet. Never share the backing spreadsheet with reviewers.
const TABLES=['studies','users','reviews','consensus','feedback','audit'];
function doGet(){return HtmlService.createHtmlOutputFromFile('Index').setTitle('OHAT Review Workspace');}
function setup_(){const props=PropertiesService.getScriptProperties();if(props.getProperty('DB_ID'))throw Error('Already set up. Do not reinitialize.');const ss=SpreadsheetApp.create('OHAT Review Workspace — private database');let db=initial_();db.users=[{id:uid(),role:'admin',token:uid(),name:'',active:true}];ensureTeam(db);props.setProperty('DB_ID',ss.getId());for(const t of TABLES){let sh=ss.insertSheet(t);sh.appendRow(['Record ID','Study / subject','Outcome','Name / actor','Status / action','Updated / time','Q1','Q2','Q3','Q4','Q5','Q6','Q7','Q8','Q9','Q10','Q11','Record JSON (authoritative)']);sh.setFrozenRows(1);}ss.deleteSheet(ss.getSheetByName('Sheet1'));writeDb_(db);Logger.log('Private spreadsheet: '+ss.getUrl());Logger.log('Administrator access code: '+db.users[0].token);Logger.log('After deploying, run registrationLink_ in the editor to obtain the private reviewer link.');}
function db_(){let id=PropertiesService.getScriptProperties().getProperty('DB_ID');if(!id)throw Error('Owner must run setup_ first');let ss=SpreadsheetApp.openById(id);let db={};for(const t of TABLES){let sh=ss.getSheetByName(t),n=sh.getLastRow();db[t]=n>1?sh.getRange(2,18,n-1,1).getValues().filter(x=>x[0]).map(x=>JSON.parse(x[0])):[];}return db;}
function cell_(v){let s=String(v??'');return /^[=+\-@]/.test(s)?"'"+s:s;}
function writeDb_(db){let ss=SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('DB_ID'));for(const t of TABLES){let sh=ss.getSheetByName(t);let rows=db[t].map(r=>[r.id,r.studyId||r.title||r.page||'',r.outcomeId||'',r.name||r.author||r.actor||'',r.status||r.action||r.role||'',r.updated||r.time||'',...Array.from({length:11},(_,i)=>r.ratings?.[i+1]?.rating||''),JSON.stringify(r)].map(cell_));if(sh.getLastRow()>1)sh.getRange(2,1,sh.getLastRow()-1,18).clearContent();if(rows.length){if(sh.getMaxRows()<rows.length+1)sh.insertRowsAfter(sh.getMaxRows(),rows.length+1-sh.getMaxRows());sh.getRange(2,1,rows.length,18).setValues(rows);} }}
function api(token,action,payload){let lock=LockService.getScriptLock();lock.waitLock(30000);try{let db=db_(),result=dispatch(db,token,action,payload||{});if(action!=='state')writeDb_(db);return result;}finally{lock.releaseLock();}}
function registrationLink_(){let lock=LockService.getScriptLock();lock.waitLock(30000);try{let db=db_();ensureTeam(db);writeDb_(db);let url=ScriptApp.getService().getUrl();if(!url)throw Error('Deploy the web app first');Logger.log('Private reviewer registration link: '+url+'?join='+encodeURIComponent(db.users.find(u=>u.role==='admin').joinKey));}finally{lock.releaseLock();}}

/**
 * Owner-only: set STUDY_SOURCE_ID and STUDY_SOURCE_TAB in Project Settings > Script properties.
 * Source must be a private Google Sheet with Study ID, Title, DOI (optional), Status
 * (included/excluded/pending; absent/unknown defaults to pending), Reason (optional).
 * Imports bibliographic fields only. Existing entries and assessments are not overwritten.
 */
function importStudySheet_(){
  const props=PropertiesService.getScriptProperties();
  const id=props.getProperty('STUDY_SOURCE_ID'), tab=props.getProperty('STUDY_SOURCE_TAB');
  if(!id||!tab)throw Error('Set STUDY_SOURCE_ID and STUDY_SOURCE_TAB first.');
  const sheet=SpreadsheetApp.openById(id).getSheetByName(tab);
  if(!sheet)throw Error('Source tab not found.');
  const rows=sheet.getDataRange().getDisplayValues();
  const headers=rows.shift().map(x=>x.trim().toLowerCase());
  const col=(...names)=>headers.findIndex(h=>names.includes(h));
  const t=col('title','study title'), sid=col('study id','id'), d=col('doi'), a=col('author','authors'), st=col('status','eligibility','screening status'), why=col('reason','exclusion reason');
  if(t<0)throw Error('The source sheet must contain a Title column.');
  const get=(r,i)=>i<0?'':String(r[i]||'').trim();
  const normDoi=x=>String(x||'').trim().toLowerCase().replace(/^https?:\/\/(?:dx\.)?doi\.org\//,'').replace(/^doi:\s*/,'');
  const normTitle=x=>String(x||'').trim().toLowerCase().replace(/\s+/g,' ');
  const lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    const db=db_();let added=0, skipped=0;
    for(const r of rows){
      const title=get(r,t),doi=get(r,d),id=get(r,sid);
      if(!title)continue;
      if(db.studies.some(s=>(id&&s.id===id)||(doi&&normDoi(s.doi)===normDoi(doi))||normTitle(s.title)===normTitle(title))){skipped++;continue;}
      const raw=get(r,st).toLowerCase(),status=['included','excluded','pending'].includes(raw)?raw:'pending';
      db.studies.push({id:id||uid(),title,author:get(r,a),doi,status,reason:get(r,why)||'Imported; verify eligibility where pending',model:'',designText:'',source:'Private study register',outcomes:[]});
      added++;
    }
    db.audit.push({id:uid(),time:now(),actor:'Owner',action:'Private study register imported',detail:added+' added; '+skipped+' duplicates skipped'});
    writeDb_(db);Logger.log('Imported '+added+' studies; skipped '+skipped+' duplicates. Verify pending eligibility in the application.');
  }finally{lock.releaseLock();}
}
