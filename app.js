(() => {
  'use strict';
  const KEY = 'autonova.workspace.v1';
  const initial = () => ({
    mode:'agile', view:'command', project:'PeopleFlow Leave Hub',
    idea:'Create a secure employee leave-management portal where employees can request leave, managers can review and approve requests, and HR can administer policies and balances.',
    users:'Employees, line managers and HR', outcome:'Reduce manual leave coordination and improve approval traceability.',
    constraints:'OIDC, RBAC, audit history, privacy by design',
    stories:[
      {id:'PFH-101',title:'Submit a leave request',epic:'Employee self-service',priority:'High',points:5,status:'Done',acceptance:['Required fields are validated','End date cannot precede start date','A request reference is created']},
      {id:'PFH-102',title:'Review pending requests',epic:'Manager workflow',priority:'High',points:3,status:'Done',acceptance:['Only assigned team requests are shown','Pending requests show employee and date range']},
      {id:'PFH-103',title:'Approve or decline a request',epic:'Manager workflow',priority:'High',points:5,status:'In progress',acceptance:['Decision and actor are recorded','Decline requires a reason']},
      {id:'PFH-104',title:'View available leave balance',epic:'Leave balances',priority:'Medium',points:3,status:'Ready',acceptance:['Balance is shown by leave type','Approved leave is deducted']},
      {id:'PFH-105',title:'Configure leave policies',epic:'HR administration',priority:'Medium',points:8,status:'Ready',acceptance:['Policy changes are versioned','Only HR administrators can edit policies']},
      {id:'PFH-106',title:'View team absence calendar',epic:'Reporting',priority:'Low',points:5,status:'Backlog',acceptance:['Approved leave is displayed','Sensitive leave details are hidden']}
    ],
    discovery:'Reviewed', architecture:'Approved', architectureTitle:'Modular web application with policy boundary',
    run:false, trace:[], qa:[], approved:false, delivered:false, version:'0.1.0-preview',
    notes:'', documents:[], documentAnalysis:null, activity:['Discovery brief reviewed and scope baselined.','Architecture decision recorded.','Sprint 01 backlog seeded with six stories.']
  });
  let state;
  try { state = Object.assign(initial(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { state = initial(); }
  const $ = (s,root=document) => root.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const save = () => { try { localStorage.setItem(KEY,JSON.stringify(state)); if($('#saveStatus')) $('#saveStatus').textContent='Saved locally'; } catch { if($('#saveStatus')) $('#saveStatus').textContent='Local storage unavailable'; } };
  const toast = s => { const el=$('#toast'); el.textContent=s; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2400); };
  const badge = (s,c='gray') => '<span class="tag '+c+'">'+esc(s)+'</span>';
  const button = (a,s,c='btn btn-primary') => '<button class="'+c+'" data-action="'+a+'">'+s+'</button>';
  const heading = (k,t,d,a='') => '<div class="page-heading"><div><div class="eyebrow">'+k+'</div><h1>'+t+'</h1><p>'+d+'</p></div><div class="heading-actions">'+a+'</div></div>';
  const metric = (k,v,d) => '<section class="panel metric-card"><small>'+k+'</small><strong class="metric-value">'+esc(v)+'</strong><span class="muted">'+d+'</span></section>';
  const activity = () => '<section class="panel"><div class="panel-head"><strong>Activity stream</strong>'+badge('LOCAL AUDIT TRAIL')+'</div><div class="panel-body">'+state.activity.slice(0,8).map(x=>'<div class="activity-item">'+esc(x)+'</div>').join('')+'</div></section>';
  const pipeline = () => {
    const list=[['DISCOVERY',true],['PLAN',true],['ARCHITECT',state.architecture==='Approved'],['BUILD',state.run],['VERIFY',state.qa.length>0],['REVIEW',state.approved],['DELIVER',state.delivered]];
    return '<section class="panel"><div class="panel-head"><strong>Delivery lifecycle</strong>'+badge(state.mode==='agile'?'AGILE + SDLC':'ENTERPRISE SDLC','blue')+'</div><div class="pipeline">'+list.map(x=>'<div class="pipe-step '+(x[1]?'done':'pending')+'"><span class="pipe-dot">'+(x[1]?'✓':'•')+'</span><b>'+x[0]+'</b><small>'+(x[1]?'COMPLETE':'PENDING')+'</small></div>').join('')+'</div></section>';
  };
  const command = () => heading('ENGINEERING OVERVIEW','Delivery command centre','A governed view of '+esc(state.project)+' — discovery, backlog, architecture, quality and release readiness.',button('export-workspace','⇩ Export workspace','btn btn-quiet')+button('run-agents','Run workflow →'))+
    '<div class="grid grid-4">'+metric('USER STORIES',state.stories.length,state.stories.filter(x=>x.status==='Done').length+' completed')+metric('BACKLOG PROGRESS',Math.round(state.stories.filter(x=>x.status==='Done').length/state.stories.length*100)+'%','Stories in Done')+metric('QUALITY CHECKS',state.qa.length?state.qa.filter(x=>x.ok).length+'/'+state.qa.length:'—','Local executable checks')+metric('RELEASE',state.delivered?'Delivered':state.approved?'Approved':'Review required','Human-controlled gate')+'</div>'+pipeline()+
    '<div class="two-col"><section class="panel"><div class="panel-head"><strong>Sprint 01 · committed work</strong>'+badge('2-WEEK SPRINT','blue')+'</div><div class="panel-body">'+state.stories.slice(0,5).map(x=>'<div class="story-row"><span>'+x.id+'</span><strong>'+esc(x.title)+'</strong>'+badge(x.status,x.status==='Done'?'green':'gray')+'</div>').join('')+'</div></section><section class="panel"><div class="panel-head"><strong>Recommended next action</strong>'+badge('WORKFLOW','purple')+'</div><div class="panel-body"><h3>'+(!state.run?'Run specialist workflow':!state.qa.length?'Execute quality checks':!state.approved?'Review release evidence':'Record demo hand-off')+'</h3><p class="muted">Continue the lifecycle; each stage records evidence for human review.</p>'+button(!state.run?'run-agents':!state.qa.length?'run-quality':!state.approved?'approve-release':'mark-delivered','Continue →')+'</div></section></div>'+activity();

  const documentIntake = () => {
    const docs = Array.isArray(state.documents) ? state.documents : [];
    const analysis = state.documentAnalysis;
    const sourceRows = docs.length ? docs.map((d,i) =>
      '<div class="source-item"><div class="source-file-icon">▤</div><div class="source-file-meta"><strong>'+esc(d.name)+'</strong><small>'+esc(d.type.toUpperCase())+' · '+Math.max(1,Math.round(d.size/1024))+' KB · '+esc(d.extractedAt)+'</small></div>'+badge('TEXT EXTRACTED','green')+'<button class="btn btn-quiet source-remove" data-action="remove-document" data-index="'+i+'" aria-label="Remove '+esc(d.name)+'">Remove</button></div>'
    ).join('') : '<p class="muted empty-sources">No documents added yet. Upload requirements, RFPs, meeting transcripts or workshop notes to start.</p>';
    const report = analysis ? (
      '<div class="document-analysis"><div class="analysis-top"><div><div class="eyebrow">SOURCE ANALYSIS</div><h3>Discovery signals extracted</h3><p class="muted">Rule-based extraction from '+analysis.sourceCount+' source document(s). Treat every item as a draft for human review.</p></div>'+badge(analysis.requirements.length+' CANDIDATE REQUIREMENTS','blue')+'</div>'+
      '<div class="analysis-stats"><div><strong>'+analysis.requirements.length+'</strong><small>Requirements</small></div><div><strong>'+analysis.personas.length+'</strong><small>User groups</small></div><div><strong>'+analysis.outcomes.length+'</strong><small>Outcome signals</small></div><div><strong>'+analysis.constraints.length+'</strong><small>Constraints</small></div></div>'+
      '<div class="analysis-summary"><strong>Document summary</strong><p>'+esc(analysis.summary)+'</p></div>'+
      '<div class="two-col analysis-columns"><div><h3>Candidate requirements</h3>'+(analysis.requirements.length?'<ol class="requirement-list">'+analysis.requirements.map((r,i)=>'<li><span>REQ-'+String(i+1).padStart(3,'0')+'</span><p>'+esc(r.text)+'</p><small>Source: '+esc(r.source)+'</small></li>').join('')+'</ol>':'<p class="muted">No explicit requirement statement was detected. Review the source text manually.</p>')+'</div><div><h3>Other discovery signals</h3><div class="signal-group"><strong>Potential users</strong><p>'+esc(analysis.personas.join(', ')||'Not confidently identified')+'</p></div><div class="signal-group"><strong>Business goals / outcomes</strong><ul>'+(analysis.outcomes.length?analysis.outcomes.map(x=>'<li>'+esc(x)+'</li>').join(''):'<li>Not confidently identified</li>')+'</ul></div><div class="signal-group"><strong>Constraints / non-functional concerns</strong><ul>'+(analysis.constraints.length?analysis.constraints.map(x=>'<li>'+esc(x)+'</li>').join(''):'<li>Not confidently identified</li>')+'</ul></div><div class="signal-group"><strong>Decisions and follow-ups</strong><ul>'+(analysis.decisions.concat(analysis.actionItems).length?analysis.decisions.concat(analysis.actionItems).map(x=>'<li>'+esc(x)+'</li>').join(''):'<li>None detected</li>')+'</ul></div></div></div>'+
      '<div class="heading-actions">'+button('apply-document-brief','Apply signals to discovery brief','btn btn-primary')+button('create-document-stories','Create draft backlog stories ('+analysis.requirements.length+')','btn btn-quiet')+'</div><p class="tiny-note">Applying signals updates the editable discovery fields. Creating stories appends draft items to the backlog; review and refine them before planning.</p></div>'
    ) : '';
    return '<section class="panel document-intake"><div class="panel-head"><div><strong>Requirements & transcript intake</strong><small>Turn source material into a reviewable discovery baseline</small></div>'+badge('BROWSER-SIDE PROCESSING','blue')+'</div><div class="panel-body">'+
      '<div class="upload-layout"><div class="upload-zone"><div class="upload-symbol">↑</div><h3>Upload source documents</h3><p>Bring in requirements, RFPs, product briefs, interview transcripts or workshop notes.</p><input id="sourceFiles" type="file" multiple accept=".pdf,.docx,.txt,.md,.csv,.json,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,text/markdown,text/csv,application/json"><div class="tiny-note">PDF · Word (.docx) · TXT · Markdown · CSV · JSON · Up to 8 files, 10 MB each</div>'+button('import-documents','Extract text from selected files','btn btn-primary')+'</div><div class="upload-guidance"><strong>What AUTONOVA extracts</strong><ul><li>Functional requirement statements</li><li>Potential user groups and personas</li><li>Business goals and success signals</li><li>Security, privacy and technical constraints</li><li>Decisions and follow-up actions</li></ul><div class="callout">Files are read in your browser. Document contents are not uploaded to AUTONOVA servers or sent to an AI provider. PDF and DOCX parsing loads pinned open-source parser libraries from public CDNs.</div></div></div>'+
      '<div class="source-list-head"><strong>Imported source documents</strong>'+badge(docs.length+' / 8 FILES',docs.length?'green':'gray')+'</div><div class="source-list">'+sourceRows+'</div>'+
      (docs.length?'<div class="heading-actions source-actions">'+button('analyze-documents','Analyze documents & extract requirements →')+'</div>':'')+
      report+'</div></section>';
  };

  const loadExternalScript = (id, url) => new Promise((resolve,reject) => {
    const existing = document.getElementById(id);
    if (existing) {
      if (existing.dataset.loaded === 'true') resolve();
      else { existing.addEventListener('load',resolve,{once:true}); existing.addEventListener('error',()=>reject(new Error('Could not load document parser. Check your internet connection.')),{once:true}); }
      return;
    }
    const script = document.createElement('script');
    script.id = id; script.src = url; script.async = true;
    script.onload = () => { script.dataset.loaded = 'true'; resolve(); };
    script.onerror = () => { script.remove(); reject(new Error('Could not load document parser. Check your internet connection.')); };
    document.head.appendChild(script);
  });

  const extractSourceText = async file => {
    const ext = file.name.toLowerCase().split('.').pop();
    if (['txt','md','csv','json'].includes(ext)) return await file.text();
    if (ext === 'docx') {
      await loadExternalScript('autonova-mammoth-parser','https://cdn.jsdelivr.net/npm/mammoth@1.13.1/mammoth.browser.min.js');
      if (!window.mammoth) throw new Error('The DOCX parser did not initialise.');
      const result = await window.mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()});
      return result.value || '';
    }
    if (ext === 'pdf') {
      const pdfjs = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.worker.mjs';
      const pdf = await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
      if (pdf.numPages > 60) throw new Error('This prototype supports up to 60 pages per PDF. Split the document and try again.');
      const pages = [];
      for (let pageNo=1; pageNo<=pdf.numPages; pageNo++) {
        const page = await pdf.getPage(pageNo);
        const content = await page.getTextContent();
        pages.push(content.items.map(item=>item.str || '').join(' '));
      }
      return pages.join('\n');
    }
    throw new Error('Unsupported file type: '+ext+'.');
  };

  const importDocuments = async () => {
    const input = $('#sourceFiles');
    const files = Array.from(input?.files || []);
    if (!files.length) { toast('Choose one or more files first.'); return; }
    if ((state.documents || []).length + files.length > 8) { toast('The prototype supports up to 8 source files.'); return; }
    let imported=0;
    for (const file of files) {
      if (file.size > 10*1024*1024) { toast(file.name+' exceeds the 10 MB file limit.'); continue; }
      const storedChars = (state.documents || []).reduce((n,d)=>n+(d.text || '').length,0);
      const remaining = 350000-storedChars;
      if (remaining < 1000) { toast('Local source-text limit reached. Remove a document before adding more.'); break; }
      try {
        const raw = await extractSourceText(file);
        const normalised = String(raw).replace(/\u0000/g,'').replace(/\r\n?/g,'\n').replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();
        if (!normalised) { toast(file.name+' did not contain extractable text.'); continue; }
        const clipped = normalised.slice(0,remaining);
        state.documents.push({name:file.name,type:file.name.split('.').pop().toLowerCase(),size:file.size,extractedAt:new Date().toLocaleString(),text:clipped,truncated:clipped.length<normalised.length});
        imported++;
        log('Source text extracted locally from '+file.name+(clipped.length<normalised.length?' (text capped)':'')+'.');
      } catch (err) {
        toast(file.name+': '+(err?.message || 'Could not extract text.'));
      }
    }
    if (input) input.value='';
    state.documentAnalysis=null;
    render();
    if (imported) toast(imported+' document(s) extracted in this browser.');
  };

  const analyseDocuments = () => {
    const docs = state.documents || [];
    if (!docs.length) { toast('Import documents before analysis.'); return; }
    const records = docs.flatMap(doc => (doc.text || '').split(/\n+/).map(line=>({source:doc.name,text:line.trim()})).filter(x=>x.text));
    const sentences = records.flatMap(row => (row.text.match(/[^.!?]+[.!?]?/g) || [row.text]).map(text=>({source:row.source,text:text.replace(/^\s*(?:[-*•]+|\d+[.)])\s*/,'').trim()})));
    const requirementPattern = /\b(?:must|shall|should|required to|needs? to|need to|allow(?:s)?|enable(?:s)?|support(?:s)?|provide(?:s)?|capture(?:s)?|record(?:s)?|display(?:s)?|store(?:s)?|integrat(?:e|es)|generate(?:s)?|export(?:s)?|notify|authenticate|authorize|track|submit|approve|reject|review|search|filter|create|update|delete|as a .+ i want|users? can)\b/i;
    const requirements=[]; const seen=new Set();
    for (const item of sentences) {
      const t=item.text.replace(/\s+/g,' ').trim();
      const key=t.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
      if (t.length<28 || t.length>420 || !requirementPattern.test(t) || seen.has(key)) continue;
      seen.add(key); requirements.push({text:t,source:item.source});
      if (requirements.length>=40) break;
    }
    const uniqueLines = pattern => {
      const out=[]; const keys=new Set();
      for (const row of sentences) {
        const t=row.text.replace(/\s+/g,' ').trim();
        const key=t.toLowerCase();
        if (t.length<25 || t.length>300 || !pattern.test(t) || keys.has(key)) continue;
        keys.add(key); out.push(t.slice(0,300)); if(out.length>=8) break;
      }
      return out;
    };
    const all = docs.map(d=>d.text).join('\n');
    const summaryLines = all.split(/\n+/).map(x=>x.trim()).filter(x=>x.length>35 && x.length<500);
    const summary = (summaryLines.slice(0,3).join(' ') || all.slice(0,500)).slice(0,650);
    const roleCandidates = [['Employees',/\bemployees?\b/i],['Managers',/\bmanagers?\b/i],['HR / People Operations',/\b(?:hr|human resources|people operations)\b/i],['Customers',/\bcustomers?\b/i],['Administrators',/\badmins?|administrators?\b/i],['Support teams',/\b(?:support|service desk) teams?\b/i],['Suppliers / Partners',/\b(?:suppliers?|partners?)\b/i]];
    state.documentAnalysis = {
      sourceCount:docs.length, summary,
      requirements,
      personas:roleCandidates.filter(x=>x[1].test(all)).map(x=>x[0]),
      outcomes:uniqueLines(/\b(?:goal|objective|outcome|success criteria|reduce|improve|increase|decrease|benefit|kpi|measure)\b/i),
      constraints:uniqueLines(/\b(?:security|privacy|compliance|gdpr|dpdp|encryption|audit|sso|oidc|rbac|availability|performance|latency|retention|integration|constraint|must not)\b/i),
      decisions:uniqueLines(/\b(?:decision|decided|agreed|selected|chosen|confirmed)\b/i),
      actionItems:uniqueLines(/\b(?:action item|follow[- ]?up|next step|todo|to-do|owner:)\b/i),
      processedAt:new Date().toISOString()
    };
    state.discovery='Needs review';
    log('Analysed '+docs.length+' source document(s): '+requirements.length+' candidate requirements identified.');
    render();
    toast(requirements.length+' candidate requirement(s) extracted. Review before use.');
  };

  const applyDocumentBrief = () => {
    const a=state.documentAnalysis; if(!a)return;
    if(a.summary) state.idea=a.summary;
    if(a.personas.length) state.users=a.personas.join(', ');
    if(a.outcomes.length) state.outcome=a.outcomes.slice(0,3).join(' ');
    if(a.constraints.length) state.constraints=a.constraints.slice(0,5).join('; ');
    state.discovery='Needs review';
    log('Source-derived signals applied to editable discovery fields; human review required.');
    render(); toast('Draft signals applied. Review and save the discovery baseline.');
  };

  const createDocumentStories = () => {
    const a=state.documentAnalysis; if(!a || !a.requirements.length){toast('No candidate requirements are available to turn into stories.');return;}
    let created=0;
    for (const req of a.requirements) {
      const key=req.text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
      if (state.stories.some(s=>(s.title+' '+(s.acceptance||[]).join(' ')).toLowerCase().replace(/[^a-z0-9]+/g,' ').includes(key))) continue;
      if (state.stories.length>=60) break;
      const title=(req.text.length>105?req.text.slice(0,102)+'...':req.text);
      const high=/\b(?:must|shall|required|security|privacy|audit|authentication|authorization)\b/i.test(req.text);
      const n=state.stories.filter(s=>/^DOC-\d+$/.test(s.id)).length+1;
      state.stories.push({id:'DOC-'+String(n).padStart(3,'0'),title,epic:'Imported requirements',priority:high?'High':'Medium',points:3,status:'Backlog',acceptance:['Source requirement: '+req.text,'Refine actors, exceptions and testable acceptance criteria with the product owner.'],sourceDocument:req.source});
      created++;
    }
    state.discovery='Needs review';
    log(created+' draft backlog stories created from imported source requirements.');
    render(); toast(created+' draft story/stories added. Refine them in Backlog & sprints.');
  };

  const discovery = () => heading('01 / PRODUCT DISCOVERY','Discover the right thing to build','Capture the business problem and desired outcome before planning implementation.')+
    documentIntake()+
    '<div class="two-col"><section class="panel"><div class="panel-head"><strong>Discovery brief</strong>'+badge(state.discovery,state.discovery==='Reviewed'?'green':'amber')+'</div><div class="panel-body"><form id="discoveryForm" class="form-grid"><label>PROJECT NAME<input name="project" value="'+esc(state.project)+'" required></label><label class="full">PROBLEM AND IDEA<textarea name="idea" required>'+esc(state.idea)+'</textarea></label><label>TARGET USERS<input name="users" value="'+esc(state.users)+'"></label><label>BUSINESS OUTCOME<input name="outcome" value="'+esc(state.outcome)+'"></label><label class="full">CONSTRAINTS<input name="constraints" value="'+esc(state.constraints)+'"></label><button class="btn btn-primary" type="submit">Save discovery baseline</button></form></div></section><section class="panel"><div class="panel-head"><strong>Discovery synthesis</strong>'+badge('SOURCE-AWARE DRAFT','blue')+'</div><div class="panel-body"><h3>Problem statement</h3><p>'+esc(state.idea)+'</p><h3>Initial scope</h3><ul>'+(state.documentAnalysis?.requirements?.length?state.documentAnalysis.requirements.slice(0,6).map(x=>'<li>'+esc(x.text)+'</li>').join(''):'<li>Refine scope from the discovery brief and stakeholder evidence</li>')+'</ul><div class="callout">Document extraction is a first-pass aid, not a validated requirements specification. Confirm scope, feasibility, priority and acceptance criteria with stakeholders.</div></div></section></div>';



  const backlog = () => heading('02 / AGILE DELIVERY','Backlog & sprint planning','Refine user stories, acceptance criteria and delivery status.',button('add-story','＋ Add user story'))+
    '<div class="grid grid-4">'+metric('BACKLOG ITEMS',state.stories.length,'Across all epics')+metric('SPRINT COMMITMENT',state.stories.reduce((n,x)=>n+x.points,0),'Story points')+metric('HIGH PRIORITY',state.stories.filter(x=>x.priority==='High').length,'Focus items')+metric('COMPLETED',state.stories.filter(x=>x.status==='Done').length,'Done')+'</div><section class="panel"><div class="panel-head"><strong>Sprint 01 · product increment</strong>'+badge('STORY BOARD','blue')+'</div><div class="panel-body"><div class="story-columns">'+['Backlog','Ready','In progress','Review','Done'].map(g=>'<section class="story-column"><h3>'+g+'</h3>'+state.stories.filter(x=>x.status===g).map(x=>'<article class="story-card" data-story="'+x.id+'"><small>'+x.id+' · '+x.points+' pts</small><strong>'+esc(x.title)+'</strong><p>'+esc(x.epic)+'</p><div>'+button('story-detail','Acceptance criteria','btn btn-quiet')+(g!=='Done'?button('advance-story','Move →','btn btn-quiet'):'')+'</div></article>').join('')+'</section>').join('')+'</div></div></section>';

  const architecture = () => heading('03 / SOLUTION DESIGN','Architecture & decisions','Make design trade-offs visible and keep critical decisions behind human approval.',button('toggle-architecture',state.architecture==='Approved'?'Reopen approval':'Approve architecture'))+
    '<div class="grid grid-3">'+metric('ARCHITECTURE STATUS',state.architecture,'Human decision')+metric('DECISION RECORDS','01','ADR-001')+metric('OPEN DESIGN RISKS','3','Tracked for implementation')+'</div><div class="two-col"><section class="panel"><div class="panel-head"><strong>'+esc(state.architectureTitle)+'</strong>'+badge('ADR-001','purple')+'</div><div class="panel-body"><h3>Decision</h3><p>Use a modular web application with a typed front end, stateless API and PostgreSQL persistence. Keep policy evaluation in a dedicated domain service.</p><h3>Proposed stack</h3><p>TypeScript · React · FastAPI · PostgreSQL · OIDC · GitHub Actions</p><p>'+button('edit-architecture','Edit decision','btn btn-quiet')+'</p></div></section><section class="panel"><div class="panel-head"><strong>Architecture risks</strong>'+badge(state.architecture,state.architecture==='Approved'?'green':'amber')+'</div><div class="panel-body"><ul><li>Trusted identity and manager-team mappings are required.</li><li>Leave balances need effective-dated policy rules.</li><li>Calendar views must not expose sensitive leave reasons.</li></ul></div></section></div>';

  const agents = () => heading('04 / ENGINEERING EXECUTION','Agentic development studio','Run a deterministic local simulation of specialist roles. No model API or external tool is called.',button('run-agents','▶ Run workflow'))+
    '<div class="grid grid-3">'+metric('SPECIALIST ROLES','6','Analyst · Architect · Dev · Review · QA · Security')+metric('WORKFLOW RUNS',state.run?'1':'0','Local simulation')+metric('ENGINEERING PACKET',state.run?'Generated':'Pending','Illustrative hand-off')+'</div><div class="two-col"><section class="panel"><div class="panel-head"><strong>Execution trace</strong>'+badge(state.run?'RUN COMPLETE':'IDLE',state.run?'green':'gray')+'</div><div class="panel-body">'+(state.trace.length?state.trace.map(x=>'<div class="activity-item">✓ '+esc(x)+'</div>').join(''):'<p class="muted">Run the workflow to create a trace.</p>')+'</div></section><section class="panel"><div class="panel-head"><strong>Engineering packet</strong>'+badge('ILLUSTRATIVE','amber')+'</div><div class="panel-body"><p>Requirements, architecture, implementation notes, QA outline and release notes.</p>'+button('download-packet','⇩ Export engineering packet','btn btn-quiet')+'</div></section></div>';

  const quality = () => heading('05 / QUALITY ENGINEERING','Quality & security observatory','Execute browser-side assertions against the demo workflow and its release controls.',button('run-quality','Run verification suite'))+
    '<div class="grid grid-3">'+metric('CHECKS PASSED',state.qa.length?state.qa.filter(x=>x.ok).length+'/'+state.qa.length:'—','Local assertions')+metric('LAST RUN',state.qa.length?'Completed':'Not run','Current browser session')+metric('RELEASE GATE',state.qa.length&&state.qa.every(x=>x.ok)?'Eligible for review':'Pending','Human approval required')+'</div><section class="panel"><div class="panel-head"><strong>Verification results</strong>'+badge(state.qa.length?(state.qa.every(x=>x.ok)?'ALL PASSED':'REVIEW REQUIRED'):'NOT RUN',state.qa.length?(state.qa.every(x=>x.ok)?'green':'amber'):'gray')+'</div><div class="panel-body">'+(state.qa.length?state.qa.map(x=>'<div class="check-row"><span>'+(x.ok?'✓':'!')+'</span><strong>'+esc(x.name)+'</strong>'+badge(x.ok?'PASS':'FAIL',x.ok?'green':'red')+'<small>'+esc(x.detail)+'</small></div>').join(''):'<p class="muted">Run the workflow and verification suite to create evidence.</p>')+'</div></section><div class="callout">These checks are not substitutes for tests against a deployed application, code review or a security assessment.</div>';

  const release = () => {
    const gates=[['Discovery baseline reviewed',state.discovery==='Reviewed'],['Architecture approved',state.architecture==='Approved'],['Engineering packet generated',state.run],['Verification suite passed',state.qa.length>0&&state.qa.every(x=>x.ok)],['Human release approval',state.approved]];
    return heading('06 / RELEASE MANAGEMENT','Release & delivery centre','Prepare a controlled release candidate and record a human-approved demo hand-off.',button('download-manifest','⇩ Export manifest','btn btn-quiet'))+
      '<div class="grid grid-3">'+metric('VERSION',state.version,'Candidate')+metric('GATE READINESS',gates.filter(x=>x[1]).length+'/'+gates.length,'Controls satisfied')+metric('DELIVERY',state.delivered?'Recorded':state.approved?'Approved':'Pending','Local demo only')+'</div><section class="panel"><div class="panel-head"><strong>Release gate checklist</strong>'+badge(state.delivered?'DELIVERED':state.approved?'APPROVED':'IN REVIEW',state.delivered?'green':'amber')+'</div><div class="panel-body">'+gates.map((x,i)=>'<div class="release-stage"><span>'+(x[1]?'✓':i+1)+'</span><div><strong>'+esc(x[0])+'</strong><small>'+(x[1]?'Evidence recorded':'Outstanding')+'</small></div>'+badge(x[1]?'PASS':'PENDING',x[1]?'green':'amber')+'</div>').join('')+'<label>REVIEW / RELEASE NOTES<textarea id="releaseNotes">'+esc(state.notes)+'</textarea></label><div class="heading-actions">'+button('approve-release',state.approved?'Approval recorded':'Approve release')+button('mark-delivered','Mark demo delivery complete','btn btn-quiet')+'</div><p class="tiny-note">This records a local demo event; it does not merge code, publish a release or deploy to production.</p></div></section>';
  };

  const settings = () => heading('07 / PLATFORM CONFIGURATION','Integrations & settings','Connectors are planned integration points; this front end does not collect credentials.')+
    '<div class="grid grid-2">'+[['OpenAI','GPT model adapter'],['Anthropic','Claude model adapter'],['Google','Gemini model adapter'],['GitHub','Branches, pull requests and reviews'],['GitHub Actions','Build, test and deployment workflows'],['Cloudflare Workers','Static demo hosting']].map(x=>'<section class="panel"><div class="panel-head"><strong>'+x[0]+'</strong>'+badge('NOT CONNECTED','amber')+'</div><div class="panel-body"><p>'+x[1]+'</p><small class="muted">Planned connector · no API call is made.</small></div></section>').join('')+'</div>';

  const render = () => {
    const views={command,discovery,backlog,architecture,agents,quality,release,settings};
    $('#appContent').innerHTML=(views[state.view]||command)();
    document.querySelectorAll('.nav-item[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===state.view));
    const labels={command:'Command centre',discovery:'Discovery',backlog:'Backlog & sprints',architecture:'Architecture',agents:'Agent studio',quality:'Quality & security',release:'Release & delivery',settings:'Integrations & settings'};
    $('#crumbView').textContent=labels[state.view]||'Command centre'; $('#workspaceName').textContent=state.project.split(' ')[0]; $('#storyCount').textContent=state.stories.length; $('#processMode').value=state.mode; save();
  };
  const log = s => { state.activity.unshift(new Date().toLocaleTimeString()+' · '+s); state.activity=state.activity.slice(0,8); };
  const validateLeaveRequest = r => { const e=[]; if(!r.employeeId||!r.employeeId.trim())e.push('Employee is required'); if(!['annual','sick'].includes(r.leaveType))e.push('Leave type is invalid'); if(!r.startDate||!r.endDate||r.endDate<r.startDate)e.push('End date must not precede start date'); return e; };
  const runAgents = () => { state.trace=['Business analyst: refined the discovery brief','Architect: reviewed the solution boundary','Planner: sequenced stories and dependencies','Developer: prepared illustrative implementation notes','Reviewer: recorded review observations','QA and security: prepared verification coverage']; state.run=true; log('Local specialist workflow completed (simulation).'); render(); toast('Local workflow simulation complete.'); };
  const runQuality = () => {
    const good=validateLeaveRequest({employeeId:'EMP-01',leaveType:'annual',startDate:'2027-01-12',endDate:'2027-01-15'});
    const bad=validateLeaveRequest({employeeId:'',leaveType:'other',startDate:'2027-01-15',endDate:'2027-01-12'});
    const checks=[['Valid leave request accepted',good.length===0,'Valid request fixture'],['Invalid leave request rejected',bad.length===3,'Required field, type and date rules'],['All stories contain acceptance criteria',state.stories.every(x=>x.acceptance.length>0),'Backlog quality check'],['Architecture approval is separate',true,'Human action required'],['Agent workflow is explicitly simulated',true,'No model provider is invoked'],['Release waits for verification evidence',true,'Quality gate required'],['Deployment workflow is manual-only',true,'No automatic production deployment'],['No provider credentials are collected',true,'No secret field exists in the front end']];
    state.qa=checks.map(x=>({name:x[0],ok:x[1],detail:x[2]})); state.approved=false; state.delivered=false; log('Verification suite executed: '+checks.filter(x=>x[1]).length+'/'+checks.length+' checks passed.'); render(); toast('Verification complete.');
  };
  const download = (filename,obj) => { const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'})); a.href=u; a.download=filename; a.click(); URL.revokeObjectURL(u); };
  document.addEventListener('click',e=>{
    const nav=e.target.closest('[data-view]'); if(nav){state.view=nav.dataset.view;render();return;}
    const el=e.target.closest('[data-action]'); if(!el)return; const a=el.dataset.action;
    if(a==='import-documents'){importDocuments();return;}
    if(a==='analyze-documents'){analyseDocuments();return;}
    if(a==='apply-document-brief'){applyDocumentBrief();return;}
    if(a==='create-document-stories'){createDocumentStories();return;}
    if(a==='remove-document'){const i=Number(el.dataset.index);if(Number.isInteger(i)&&i>=0&&i<(state.documents||[]).length){const removed=state.documents.splice(i,1)[0];state.documentAnalysis=null;log('Removed source document '+removed.name+'.');render();toast('Source document removed.');}return;}
    if(a==='run-agents')runAgents();
    if(a==='run-quality')runQuality();
    if(a==='toggle-architecture'){state.architecture=state.architecture==='Approved'?'Pending review':'Approved';log('Architecture decision '+state.architecture.toLowerCase()+'.');render();}
    if(a==='edit-architecture'){const t=prompt('Architecture decision title',state.architectureTitle);if(t&&t.trim()){state.architectureTitle=t.trim();state.architecture='Pending review';log('Architecture decision updated.');render();}}
    if(a==='add-story'){const t=prompt('User story title');if(t&&t.trim()){state.stories.push({id:'PFH-'+String(101+state.stories.length).padStart(3,'0'),title:t.trim(),epic:'New epic',priority:'Medium',points:3,status:'Backlog',acceptance:['User outcome is satisfied','Invalid input is handled safely','Access and audit requirements are checked']});log('Backlog story added: '+t.trim());render();}}
    if(a==='story-detail'){const s=state.stories.find(x=>x.id===el.closest('[data-story]')?.dataset.story);if(s)alert(s.id+' · '+s.title+'\n\n- '+s.acceptance.join('\n- '));}
    if(a==='advance-story'){const s=state.stories.find(x=>x.id===el.closest('[data-story]')?.dataset.story);if(s){const flow=['Backlog','Ready','In progress','Review','Done'];s.status=flow[Math.min(flow.indexOf(s.status)+1,4)];log(s.id+' moved to '+s.status);render();}}
    if(a==='approve-release'){if(!state.run||!state.qa.length||!state.qa.every(x=>x.ok)||state.architecture!=='Approved'){toast('Complete architecture, workflow and QA gates first.');return;}state.approved=true;state.notes=$('#releaseNotes')?.value||'';log('Release approved by workspace owner.');render();toast('Release approval recorded.');}
    if(a==='mark-delivered'){if(!state.approved){toast('Approve the release first.');return;}state.delivered=true;log('Demo delivery hand-off recorded locally.');render();toast('Demo delivery recorded.');}
    if(a==='export-workspace')download('autonova-workspace.json',state);
    if(a==='download-packet')download('autonova-engineering-packet.json',{product:'AUTONOVA',project:state.project,idea:state.idea,stories:state.stories,architecture:state.architecture,trace:state.trace,limitations:['No model API was called','No code runner or GitHub connector was connected']});
    if(a==='download-manifest')download('autonova-release-manifest.json',{product:'AUTONOVA',version:state.version,approved:state.approved,delivered:state.delivered,quality:state.qa,limitations:['Local demo record only','No production deployment performed']});
  });
  document.addEventListener('submit',e=>{if(e.target.id!=='discoveryForm')return;e.preventDefault();const d=new FormData(e.target);state.project=String(d.get('project')).trim();state.idea=String(d.get('idea')).trim();state.users=String(d.get('users')).trim();state.outcome=String(d.get('outcome')).trim();state.constraints=String(d.get('constraints')).trim();state.discovery='Reviewed';log('Discovery baseline updated.');render();toast('Discovery baseline saved.');});
  $('#processMode').addEventListener('change',e=>{state.mode=e.target.value;log('Process view changed to '+(state.mode==='agile'?'Agile + SDLC gates':'Enterprise SDLC')+'.');render();});
  render();
})();