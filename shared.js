export const PATIENTS=[{id:'p1',name:'林晓',age:46,identity:'110***********002X',exam:'眼部息肉样增生 · 待确认示意'},{id:'p2',name:'周宁',age:62,identity:'320***********004X',exam:'白内障 · 晶状体检查示意'},{id:'p3',name:'李悦',age:29,identity:'440***********008X',exam:'眼睛酸涩干痒 · 眼表检查示意'}];
export const DOCTOR={name:'李明',number:'DEMO-0086',dept:'眼科 · 视光门诊'};
export const GAMES={care:{name:'病例认知与护理问答',description:'根据当前演示病例，理解检查、用眼休息和何时停止体验。'},light:{name:'光点寻找',description:'依次寻找并选择静止的光点。'},shape:{name:'形状匹配',description:'根据提示，在三个形状中找到相同的一个。'},direction:{name:'方向辨认',description:'观察中央箭头，选择它指向的方向。'},memory:{name:'顺序记忆',description:'观看两张符号卡片，按刚才的顺序选择。'}};
export const key=id=>'vision-published-v2:'+id;
export function readPlan(id){try{const v=JSON.parse(localStorage.getItem(key(id))||'null');if(!v||v.patientId!==id||!Array.isArray(v.games)||!Number.isFinite(v.version))return null;v.games=v.games.filter(g=>GAMES[g.id]).map(g=>({id:g.id,rounds:Math.max(2,Math.min(12,Number(g.rounds)||6)),size:Math.max(65,Math.min(130,Number(g.size)||90))}));return v}catch{return null}}
export function publishPlan(id,data){const v={...data,patientId:id,version:Date.now(),publishedAt:new Date().toLocaleString('zh-CN'),doctor:DOCTOR};localStorage.setItem(key(id),JSON.stringify(v));return v}
export function resultKey(id){return 'vision-game-results-v2:'+id}
export function readResults(id){try{const x=JSON.parse(localStorage.getItem(resultKey(id))||'[]');return Array.isArray(x)?x:[]}catch{return []}}
export function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

export const DEMO_REPORTS={
p1:{title:'眼部息肉样增生 · 虚构教学病例',chief:'演示设定：发现眼表局部隆起，希望了解检查及处理方案。',exam:'外观与眼表结构教学示意；具体位置、组织性质及所需检查待眼科医生确认。',finding:'用户所称“息肉”在此仅作为外观描述，暂记为息肉样增生；不能据此等同于翼状胬肉或其他明确疾病。',conclusion:'眼部息肉样增生待评估。无真实影像、病理或诊断依据。',note:'互动内容用于认识标记和理解就诊过程，不能消除增生。模型显示在眼表附近，仅为占位说明，不代表准确解剖位置。',part:'cornea'},
p2:{title:'白内障 · 虚构教学病例',chief:'近半年看东西逐渐模糊，夜间灯光周围有光晕。',exam:'裂隙灯检查与晶状体结构示意；以下没有实际采集的检查数据。',finding:'教学设定：晶状体局部混浊。模型用淡白色区域解释透明结构与混浊结构的差异。',conclusion:'白内障演示案例。此结论由演示脚本设定，非自动诊断。',note:'本页面用于讲解检查与就诊沟通。小游戏不能消除晶状体混浊，也不替代正规诊疗。',part:'lens'},
p3:{title:'眼睛酸涩干痒 · 虚构教学病例',chief:'长时间使用电脑后酸涩、干痒，偶有异物感。',exam:'眼表与泪膜相关检查讲解示意；没有真实泪膜、染色或泪液检测数值。',finding:'教学设定：眼表不适，演示泪膜分布不均的示意。症状本身不能单独确诊干眼或其他疾病。',conclusion:'眼表不适待评估演示案例，病因未确定；需由医生结合检查区分。',note:'出现不适时停止屏幕体验。所配小游戏只用于展示交互，并不是干眼或眼痒的治疗。',part:'cornea'}
};
export function demoImage(id){const cataract=id==='p2',polyp=id==='p1';const canvas=document.createElement('canvas');canvas.width=640;canvas.height=360;const c=canvas.getContext('2d');c.fillStyle='#071b2b';c.fillRect(0,0,640,360);c.strokeStyle='#8edaca';c.lineWidth=3;c.beginPath();c.ellipse(320,170,110,120,0,0,Math.PI*2);c.stroke();if(polyp){c.fillStyle='#e8bb8d';c.beginPath();c.ellipse(420,160,24,35,0,0,Math.PI*2);c.fill()}else if(cataract){c.fillStyle='#a8d7e033';c.fill();c.fillStyle='#eef1dcaa';c.beginPath();c.ellipse(320,170,48,75,0,0,Math.PI*2);c.fill()}else{for(let i=0;i<7;i++){c.strokeStyle=i%2?'#8edaca':'#ddb883';c.beginPath();c.moveTo(205,110+i*18);c.quadraticCurveTo(320,80+i*18,435,110+i*18);c.stroke()}}c.fillStyle='#c2e9df';c.font='22px sans-serif';c.textAlign='center';c.fillText(polyp?'眼表隆起 · 位置未确认':cataract?'晶状体混浊 · 示意':'眼表与泪膜 · 示意',320,320);c.font='14px sans-serif';c.fillText('虚构教学图，非实际检查影像',320,345);return canvas.toDataURL('image/png')}
export function seedDemoReports(){for(const id of ['p1','p2','p3']){if(localStorage.getItem(key(id)))continue;const r=DEMO_REPORTS[id];try{publishPlan(id,{report:r,exam:{type:'exam-approved',id:r.title,demo:true,image:demoImage(id),findings:[{part:r.part,title:id==='p1'?'息肉样隆起 · 位置待确认':id==='p2'?'晶状体混浊 · 预设标记':'眼表不适区域 · 预设标记',description:r.finding,demo:true}]},games:caseGames(id)})}catch{}}}

export function caseGames(id){return id==='p1'?[{id:'care',rounds:3,size:110}]:id==='p2'?[{id:'care',rounds:3,size:120},{id:'shape',rounds:2,size:120}]:[{id:'care',rounds:3,size:120}]}
export const CARE_QUESTIONS={
p1:[{q:'模型上的隆起标记代表什么？',a:['位置待确认的教学示意','已经确诊的真实病灶'],correct:0},{q:'互动小游戏能消除息肉样增生吗？',a:['不能，处理方案由医生评估','可以靠完成任务消除'],correct:0},{q:'下一步应怎样了解这个隆起？',a:['向医生确认位置、性质与处理方案','只凭模型自行判断'],correct:0}],
p2:[{q:'这个病例重点讲解哪个结构？',a:['晶状体','眼睑'],correct:0},{q:'小游戏能使混浊的晶状体恢复透明吗？',a:['不能替代正规诊疗','多玩几次就能消除混浊'],correct:0},{q:'如果任务看不清，应该怎么做？',a:['暂停并告知医护，调整展示','强迫自己一直看'],correct:0}],
p3:[{q:'出现酸涩干痒时应继续任务吗？',a:['先暂停，告诉医护自己的感受','为了完成进度坚持'],correct:0},{q:'仅凭酸涩干痒就能确定病因吗？',a:['不能，需要医生评估','一定只是普通疲劳'],correct:0},{q:'休息提示出现时怎么做？',a:['放下设备，休息后再决定是否继续','忽略提示继续操作'],correct:0}]
};
