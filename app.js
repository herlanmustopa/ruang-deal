'use strict';
const $=id=>document.getElementById(id);
const root=document.documentElement, main=$('main'), dialog=$('dialog');
const icon=(k)=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('rd-'+k))??f}catch{return f}};
function save(k,v){try{localStorage.setItem('rd-'+k,v)}catch{}}
const selection=(k,f)=>{let ids=read(k,f);return Array.isArray(ids)?[...new Set(ids.filter(asset))]:f}
const dark=()=>root.dataset.theme==='dark';
let saved=new Set(selection('saved',['setiabudi','bogor'])),pair=selection('pair',['dago','cikarang']).slice(0,2);
if(pair.length!==2)pair=['dago','cikarang'];
let page='peluang',detail=null,tab=0,scenario=1,slide=0,backPage='peluang',timer;
let comparisonScenario=1;
let sortKey='',ascending=true,query='',filters={};
const featureIds=['dago','cikarang','setiabudi'];
const labels={peluang:'Peluang',tersimpan:'Tersimpan',bandingkan:'Bandingkan'};
const tabs=['Ringkasan','Arus kas','Risiko','Dokumen'];
const legal='<p class="legal">Seluruh aset, dokumen, dan angka di sini bersifat fiktif. Proyeksi menggunakan asumsi simulasi. Kesiapan transaksi tidak menjamin kelayakan usaha atau hasil investasi.</p>';
const demo='<span class="data">Data simulasi</span>';
function notice(msg){clearTimeout(timer);$('toast').textContent=msg;$('toast').classList.add('show');timer=setTimeout(()=>$('toast').classList.remove('show'),2300)}
function header(){
 $('header').innerHTML=`<div class="shell"><a class="brand" href="#peluang" aria-label="Ruang Deal, halaman peluang"><img src="assets/brand${dark()?'-night':''}.png" alt="Ruang Deal"></a>
 <nav class="nav" aria-label="Menu utama">${Object.entries(labels).map(([k,n])=>`<a ${(detail?backPage:page)===k?'class="current" aria-current="page"':''} href="#${k}">${n}</a>`).join('')}</nav>
 <div class="controls"><button class="icon" data-action="theme" aria-label="Gunakan mode ${dark()?'terang':'gelap'}" title="Mode ${dark()?'terang':'gelap'}">${icon(dark()?'Sun':'Moon')}</button><button class="profile" data-action="profile" aria-label="Preferensi tampilan"><span>HM</span>${icon('ChevronDown')}</button></div></div>`;
}
const scene=(id,cls='')=>`<span aria-hidden="true" class="scene ${id} ${cls}"><img alt="" src="assets/architecture.webp"></span>`;
const tag=d=>`<span class="tag${d.ready?'':' conditional'}">${statusLabel(d)}</span>`;
const place=d=>`<div class="location">${icon('MapPin')}${d.city}<b>·</b>${d.type}</div>`;
const metrics=(d,i=1)=>`<dl class="metrics"><div><dt>Modal proyek</dt><dd>${money(d.capital)}</dd></div><div><dt>Proyeksi IRR</dt><dd>${model(d,i).irr}</dd></div><div><dt>Periode</dt><dd>${yrs(d)}</dd></div></dl>`;
const dest=d=>'#aset/'+d.id+'/'+page;
function bookmark(d,overlay=false){
 const marked=saved.has(d.id), label=(marked?'Hapus dari tersimpan':'Simpan')+' — '+d.name;
 return `<button data-action="save" data-id="${d.id}" class="save icon${overlay?' over':''}${marked?' active':''}" aria-pressed="${marked}" title="${label}" aria-label="${label}">${icon('Bookmark')}</button>`;
}
function hero(){
 const d=asset(featureIds[slide]);
 $('hero').innerHTML=`${scene(d.id)}<div class="shade"></div>${bookmark(d,true)}
 <div class="feature"><div class="kicker">PILIHAN ANALIS</div>
 <h2><a href="${dest(d)}">${d.name}</a></h2>${place(d)}${metrics(d)}
 <a class="btn" href="${dest(d)}">Lihat kajian</a></div>
 <div class="inline pager"><span class="counter" aria-live="polite" aria-label="Pilihan ${slide+1} dari 3">0${slide+1}<i>/</i>03</span>
 <button class="icon" aria-label="Pilihan sebelumnya" data-action="prev">${icon('ArrowLeft')}</button><button class="icon" aria-label="Pilihan berikutnya" data-action="next">${icon('ArrowRight')}</button></div>`;
}
const headline=t=>`<div class="flex topline"><h1>${t}</h1><div class="meta">${demo}<span class="date">${icon('Calendar')}24 Des 2026</span></div></div>`;
const cols={name:'Aset',capital:'Modal proyek',rate:'Proyeksi IRR',years:'Periode',ready:'Kesiapan transaksi'};
const ordering={name:d=>d.name,capital:d=>d.capital,rate:d=>model(d).rate,years:d=>d.cash.length,ready:d=>d.ready?0:1};
const choices={
 type:{label:'Jenis aset',options:[...new Set(deals.map(d=>d.type))],match:(d,v)=>d.type===v},
 capital:{label:'Modal proyek',options:['Hingga Rp20 miliar','Di atas Rp20–30 miliar','Di atas Rp30 miliar'],match:(d,v,i)=>i===0?d.capital<=20:i===1?d.capital>20&&d.capital<=30:d.capital>30},
 ready:{label:'Kesiapan transaksi',options:['Ready to Deal','Conditional'],match:(d,v)=>statusLabel(d)===v},
 years:{label:'Periode',options:['Hingga 5 tahun','Lebih dari 5 tahun'],match:(d,v,i)=>i===0?d.cash.length<=5:d.cash.length>5}
};
function results(){
 const q=query.toLowerCase().trim();
 const list=deals.filter(d=>(page!=='tersimpan'||saved.has(d.id))&&
  [d.city,d.name,d.type].join(' ').toLowerCase().includes(q)&&
  Object.entries(filters).every(([k,v])=>choices[k].match(d,v,choices[k].options.indexOf(v))));
 if(sortKey)list.sort((a,b)=>{let x=ordering[sortKey](a),y=ordering[sortKey](b);return (ascending?1:-1)*(typeof x==='string'?x.localeCompare(y,'id'):x-y)});
 return list;
}
function drawList(){
 const list=results(),keys=Object.keys(filters),noneSaved=page==='tersimpan'&&!saved.size;
 $('count').textContent=list.length;
 $('filter').innerHTML=icon('SlidersHorizontal')+'Filter'+(keys.length?' ('+keys.length+')':'');
 $('chips').innerHTML=keys.length?`<div class="filters-active">${keys.map(k=>`<button class="filter-value" data-action="clear-one" data-id="${k}" aria-label="Hapus filter ${filters[k]}">${filters[k]} ${icon('X')}</button>`).join('')}<button data-action="clear">Hapus semua</button></div>`:'';
 if(!list.length){$('grid').innerHTML=`<div class="empty"><h3>${noneSaved?'Belum ada aset tersimpan':'Aset tidak ditemukan'}</h3><p>${noneSaved?'Tekan ikon penanda pada aset yang ingin Anda tinjau kembali.':'Coba kata kunci lain atau longgarkan filter.'}</p>${noneSaved?'<a class="btn" href="#peluang">Lihat peluang</a>':'<button class="btn" data-action="clear">Atur ulang pencarian</button>'}</div>`;return}
 $('grid').innerHTML=`<div class="narrow sort-mobile"><button data-action="order">${icon('ListFilter')}${sortKey?cols[sortKey]+' '+(ascending?'↑':'↓'):'Urutkan'}</button></div>
 <table class="deals" aria-label="Daftar aset"><thead><tr>${Object.entries(cols).map(([k,v])=>`<th scope="col" aria-sort="${sortKey!==k?'none':ascending?'ascending':'descending'}"><button data-action="sort" data-id="${k}">${v} ${icon(sortKey===k?(ascending?'ChevronUp':'ChevronDown'):'ChevronsUpDown')}</button></th>`).join('')}<th aria-label="Simpan"></th></tr></thead><tbody>
 ${list.map(d=>`<tr data-row="${d.id}"><td><a class="name" href="${dest(d)}">${scene(d.id,'thumb')}<span>${d.name}<small>${d.city}</small></span></a></td><td><span class="narrow">Modal proyek</span>${money(d.capital)}</td><td><span class="narrow">Proyeksi IRR</span>${model(d).irr}</td><td><span class="narrow">Periode</span>${yrs(d)}</td><td>${tag(d)}</td><td>${bookmark(d)}</td></tr>`).join('')}
 </tbody></table>`;
}
function listView(){
 const home=page==='peluang';
 main.innerHTML=headline(home?'Peluang investasi':'Tersimpan')+(home?'<section id="hero" class="hero" aria-label="Pilihan analis" aria-roledescription="karusel"></section>':'')+
 `<section><div class="toolbar flex"><h2>${home?'Semua peluang':'Aset tersimpan'} <span class="count" id="count" aria-live="polite"></span></h2>
 <div class="fields"><label class="search">${icon('Search')}<input id="q" type="search" aria-label="Cari aset atau lokasi" placeholder="Cari aset atau lokasi" autocomplete="off"></label>
 <button id="filter" class="btn" data-action="filters">Filter</button></div></div><div id="chips"></div><div id="grid"></div></section>`+legal;
 if(home)hero();
 $('q').value=query;$('q').oninput=e=>{query=e.target.value;drawList()};drawList();
}
function modal(title,body){
 dialog.innerHTML=`<div class="flex dlghead"><h2 id="dialogTitle">${title}</h2><button class="icon" data-action="close" aria-label="Tutup">${icon('X')}</button></div>`+body;
 if(!dialog.open)dialog.showModal();
}
function showFilters(){
 modal('Filter peluang',`<form id="formFilter">${Object.entries(choices).map(([k,v])=>`<label class="field">${v.label}<span class="sel"><select name="${k}"><option value="">Semua</option>${v.options.map(o=>`<option ${filters[k]===o?'selected':''}>${o}</option>`).join('')}</select>${icon('ChevronDown')}</span></label>`).join('')}
 <div class="flex actions"><button type="button" class="link" data-action="reset-filter">Atur ulang</button><button class="btn primary">Terapkan filter</button></div></form>`);
 $('formFilter').onsubmit=e=>{e.preventDefault();filters=Object.fromEntries([...new FormData(e.target)].filter(x=>x[1]));dialog.close();drawList()};
}
function orderMenu(){modal('Urutkan peluang',Object.entries(cols).map(([k,n])=>`<div class="orderline flex"><span>${n}</span><div class="inline">${['Naik','Turun'].map((v,i)=>`<button class="btn${sortKey===k&&ascending===!i?' primary':''}" data-action="sort" data-dir="${i}" data-id="${k}">${v}</button>`).join('')}</div></div>`).join('')+'<button class="link" data-action="sort" data-id="">Urutan awal</button>')}
function profile(){
 modal('Preferensi tampilan',`<p class="soft">Profil investor · HM</p>
 <div class="pref flex"><span>Mode gelap</span><button class="switch" role="switch" aria-label="Mode gelap" aria-checked="${dark()}" data-action="theme"></button></div>
 <div class="pref flex"><span>Teks lebih besar</span><button class="switch" role="switch" aria-label="Teks lebih besar" aria-checked="${root.classList.contains('large')}" data-action="size"></button></div>
 <p class="soft">Preferensi dan aset tersimpan berlaku di peramban ini. Semua informasi dalam prototipe adalah simulasi.</p>`);
}

function grade(d){
 return d.ready?'Tim simulasi sudah menelaah kewenangan penjual, dokumen hak, penguasaan fisik, riwayat sengketa, dan jalur transaksi. Kelayakan usaha perlu dinilai terpisah.':'Masih ada syarat transaksi yang belum terpenuhi. '+d.doc;
}
function section(title,t){return '<section class="section"><h3>'+title+'</h3><p>'+t+'</p></section>'}
function facts(items){return '<dl class="facts">'+items.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'}
function summary(d){
 return `<div class="two"><div>${section('Konsep usaha',d.concept)}${section('Risiko utama',d.risk)}${section('Operator',d.operator)}${section('Strategi keluar',d.exit)}</div>
 <aside><h3>Profil aset</h3>${facts([['Luas tanah',d.area],['Luas bangunan',d.building],['Akuisisi',money(d.capital-d.setup)],['Penyiapan aset',money(d.setup)]])}
 <h3>Kesiapan transaksi</h3><p>${grade(d)}</p>
 <button class="link" data-action="tab" data-id="3">Tinjau dokumen</button></aside></div>`;
}
function scenarioBar(){
 return `<div class="switcher" role="group" aria-label="Skenario proyeksi">${scenarios.map((s,i)=>`<button data-action="scenario" data-id="${i}" aria-pressed="${i===scenario}">${s.label}</button>`).join('')}</div>`;
}
function cashFlow(d){
 const m=model(d,scenario),last=d.cash.length;
 return `<div class="cashhead flex"><h3>Simulasi arus kas</h3>${scenarioBar()}</div>
 <p class="note">${scenarios[scenario].note}</p>
 <div class="two"><div><div class="results" aria-live="polite">${facts([['IRR proyek',m.irr],['Kelipatan modal',m.multiple],['Hasil penjualan',money(m.sale)]])}</div>
 <div class="flex ledger-title"><strong>Arus kas tahunan</strong><span class="soft">Rp miliar</span></div>
 <table class="ledger"><thead><tr><th>Tahun</th><th>Operasi</th><th>Aset¹</th><th>Total</th></tr></thead><tbody>
 ${m.flows.map((v,i)=>`<tr><th>${i===0?'Awal':i}</th><td>${i>0?nf(m.op[i-1],2,3):'—'}</td><td>${i===0?nf(-d.capital,2):i===last?nf(m.sale,2,4):'—'}</td><td>${nf(v,2,4)}</td></tr>`).join('')}</tbody></table>
 <p class="soft">¹ Kolom aset memuat modal awal proyek dan hasil penjualan di akhir periode. Angka negatif menunjukkan pengeluaran.</p></div>
 <aside>${section('Asumsi operasi',d.assumption)}
 ${section('Strategi keluar',d.exit)}
 <details open><summary>Cara membaca IRR</summary><p>IRR adalah tingkat diskonto tahunan yang membuat nilai kini bersih arus kas proyek sama dengan nol. Dalam skenario ini, ${nf(m.sale/(m.sale+m.op.reduce((sum,v)=>sum+v,0))*100,1,1)}% penerimaan berasal dari penjualan aset.</p><p>Simulasi sebelum pajak dan pendanaan menggunakan arus kas akhir tahun. Kelipatan modal membagi total penerimaan bersih dengan modal awal. Angka dihitung sebelum pembulatan.</p></details></aside></div>`;
}
function risks(d){
 const share=nf(100*d.sale/(d.sale+d.cash.reduce((a,b)=>a+b,0)),1,1);
 return `<div class="two"><div>${section('Risiko utama',d.risk)}${section('Yang perlu diperiksa',d.check)}
 ${section('Ketergantungan pada penjualan',share+'% dari total penerimaan dalam skenario dasar berasal dari penjualan aset. Penurunan harga jual atau penundaan transaksi akan mengubah hasil proyek.')}
 ${section('Kesiapan transaksi',grade(d))}</div><aside><h3>Kepekaan proyeksi IRR</h3>
 ${facts(scenarios.map((s,i)=>[s.label,model(d,i).irr]))}
 <p>Dalam skenario konservatif, arus kas operasi turun 20% dan hasil penjualan turun 25%. Kerugian bisa lebih besar jika penjualan tertunda atau biaya meningkat.</p>
 <button class="link" data-action="conservative">Lihat arus kas konservatif</button></aside></div>`;
}
function documents(d){
 const items=[
 ['Ringkasan aset',d.city+' · '+d.type+'. Luas tanah '+d.area+' dan luas bangunan '+d.building+'. Nilai akuisisi dalam simulasi sebesar '+money(d.capital-d.setup)+'.','Tersedia'],
 ['Catatan pemeriksaan transaksi',grade(d),d.ready?'Ditelaah':'Bersyarat'],
 [d.source,d.assumption+' Anggaran penyiapan aset sebesar '+money(d.setup)+'.','Asumsi'],
 ['Tindak lanjut analis',d.doc+' '+d.check,'Perlu ditinjau']
 ];
 return `<div class="reading"><h3>Dokumen kajian</h3><p class="note">Contoh ringkasan dokumen per 24 Desember 2026. Tidak ada berkas asli atau data pemilik dalam prototipe ini.</p>
 ${items.map(([n,v,s],i)=>`<details class="doc" ${i===0?'open':''}><summary>${icon('FileText')}<span>${n}<small>${s}</small></span>${icon('ChevronDown')}</summary><p>${v}</p></details>`).join('')}</div>`;
}
function drawTab(){
 $('tabs').innerHTML=tabs.map((t,i)=>`<button class="tab ${tab===i?'current':''}" data-action="tab" data-id="${i}" aria-pressed="${tab===i}">${t}</button>`).join('');
 $('panel').innerHTML=[summary,cashFlow,risks,documents][tab](detail);
 $('panel').setAttribute('aria-label',tabs[tab]);
 $('measures').innerHTML=metrics(detail,tab===1?scenario:1);
}
function detailView(d){
 main.innerHTML=`<div class="detail"><div class="flex crumb"><a class="inline" href="#${backPage}">${icon('ChevronLeft')}${labels[backPage]}</a>${demo}</div>
 <section class="overview"><div class="detail-photo">${scene(d.id)}${bookmark(d,true)}</div>
 <div class="detail-main"><h1>${d.name}</h1>${place(d)}<div class="stat">${tag(d)}</div><div id="measures"></div>
 <div class="compare-action"><button data-action="compare" class="btn primary">${icon('ChartNoAxesColumnIncreasing')}Bandingkan aset</button></div>
 </div></section>
 <nav class="tabs" id="tabs" aria-label="Bagian kajian"></nav><div id="panel" role="region"></div>${legal}</div>`;
 drawTab();
}
function pick(index,other){
 modal('Pilih aset pembanding',`<p class="soft">Bandingkan dengan ${asset(other).name}.</p><div class="options">${deals.filter(d=>d.id!==other).map(d=>`<button class="option" data-action="choose" data-id="${d.id}" data-index="${index}" data-other="${other}">${scene(d.id,'mini')}<span>${d.name}<small>${money(d.capital)} · ${yrs(d)}</small></span>${!detail&&d.id===pair[index]?icon('Check'):''}</button>`).join('')}</div>`);
}
function compareView(){
 const two=pair.map(asset);
 const attrs=[
 ['Modal proyek',d=>money(d.capital)],['Proyeksi IRR',d=>model(d,scenario).irr],['Periode',yrs],['Kelipatan modal',d=>model(d,scenario).multiple],
 ['Hasil penjualan',d=>money(model(d,scenario).sale)],['Kesiapan transaksi',tag],['Konsep usaha',d=>d.concept],['Risiko utama',d=>d.risk],['Operator',d=>d.operator],['Strategi keluar',d=>d.exit]
 ];
 main.innerHTML=headline('Bandingkan aset')+`<div class="cmp-intro flex"><strong>Skenario proyeksi</strong>${scenarioBar()}</div><p class="note">${scenarios[scenario].note}</p>
 <div class="cmp"><div class="choices-row pairgrid"><div class="cmp-label">Aset pilihan</div>
 ${two.map((d,i)=>`<div class="compare-card"><a href="${dest(d)}">${scene(d.id,'pair-photo')}<h3>${d.name}</h3></a><div class="soft">${d.city}</div>
 <button class="link" data-action="swap" data-index="${i}" aria-label="Ganti ${d.name}">Ganti aset</button></div>`).join('')}</div>
 <div aria-live="polite">${attrs.map(([n,f],i)=>`<div class="pairgrid${i<5?' num':''}"><div class="cmp-label">${n}</div>${two.map(d=>`<div>${f(d)}</div>`).join('')}</div>`).join('')}</div>
 <div class="pairgrid pair-action"><div></div>${two.map(d=>`<div><a class="btn primary" href="${dest(d)}">Lihat kajian</a></div>`).join('')}</div></div>`+legal;
}
function draw(){
 const [key,id,from]=location.hash.slice(1).split('/');
 detail=key==='aset'?asset(id):null;
 const prev=page;
 page=Object.hasOwn(labels,key)?key:'peluang';
 if(detail)backPage=Object.hasOwn(labels,from)?from:'peluang';
 if(!detail&&page!==prev&&page!=='bandingkan'){query='';filters={};sortKey=''}
 if(detail)page=backPage;
 tab=0;scenario=1;
 if(page==='bandingkan'){
  scenario=comparisonScenario;
  if(detail&&scenario!==1)tab=1;
 }
 if(dialog.open)dialog.close();
 document.body.classList.toggle('reading-page',!!detail);
 document.title=(detail?detail.name:labels[page])+' · Ruang Deal';
 header();if(detail)detailView(detail);else if(page==='bandingkan')compareView();else listView();
 const y=detail?0:scrollMap[page]||0;
 window.scrollTo(0,y);
}
const scrollMap={};
window.history.scrollRestoration='manual';
window.addEventListener('hashchange',draw);
function focusAction(a,id){
 const item=document.querySelector('[data-action="'+a+'"]'+(id===undefined?'':'[data-id="'+id+'"]'));
 if(item)item.focus({preventScroll:true});
}
function toggleSave(id,el){
 const d=asset(id),was=saved.has(id);if(was)saved.delete(id);else saved.add(id);
 save('saved',[...saved]);
 if(page==='tersimpan'&&!detail)drawList();else{
  const overlay=el.classList.contains('over');
  document.querySelectorAll('[data-action="save"][data-id="'+id+'"]').forEach(b=>{b.outerHTML=bookmark(d,b.classList.contains('over'))});
  const b=document.querySelector('.save'+(overlay?'.over':':not(.over)')+'[data-id="'+id+'"]');if(b)b.focus({preventScroll:true});
 }
 notice(was?'Dihapus dari tersimpan':'Aset disimpan');
}
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');
 if(!t){
  if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
  const row=e.target.closest('[data-row]');if(row){scrollMap[page]=window.scrollY;location.hash=dest(asset(row.dataset.row))}return;
 }
 if(t.matches('a')){
  if(!detail)scrollMap[page]=window.scrollY;
  const hash=t.getAttribute('href');if(hash==='#main'){e.preventDefault();main.focus();return}
  if(!detail&&hash==='#'+page){e.preventDefault();window.scrollTo(0,0)}
  if(!detail&&hash.startsWith('#')&&!hash.includes('/'))scrollMap[hash.slice(1)]=0;
  return;
 }
 const {action:a,id,index,dir,other}=t.dataset;
 switch(a){
  case 'theme':root.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('rd-theme',root.dataset.theme)}catch{}header();if(dialog.open)t.setAttribute('aria-checked',dark());else focusAction('theme');break;
  case 'size':root.classList.toggle('large');t.setAttribute('aria-checked',root.classList.contains('large'));try{localStorage.setItem('rd-size',root.classList.contains('large')?'large':'normal')}catch{}break;
  case 'profile':profile();break;
  case 'close':dialog.close();break;
  case 'prev':case 'next':slide=(slide+(a==='prev'?2:1))%3;hero();focusAction(a);break;
  case 'save':toggleSave(id,t);break;
  case 'filters':showFilters();break;
  case 'reset-filter':$('formFilter').querySelectorAll('select').forEach(x=>x.selectedIndex=0);break;
  case 'clear':query='';filters={};$('q').value='';drawList();$('q').focus();break;
  case 'clear-one':delete filters[id];drawList();break;
  case 'order':orderMenu();break;
  case 'sort':ascending=dir!==undefined?dir==='0':sortKey===id?!ascending:true;sortKey=id;if(dialog.open)dialog.close();drawList();focusAction(dir===undefined?'sort':'order',dir===undefined?id:undefined);break;
  case 'tab':case 'conservative':tab=a==='tab'?Number(id):1;scenario=a==='conservative'?0:1;drawTab();focusAction('tab',tab);if($('tabs').getBoundingClientRect().top<0)$('tabs').scrollIntoView();break;
  case 'scenario':scenario=Number(id);if(detail)drawTab();else{comparisonScenario=scenario;compareView()}focusAction('scenario',id);break;
  case 'compare':pick(1,detail.id);break;
  case 'swap':pick(Number(index),pair[1-Number(index)]);break;
  case 'choose':pair[Number(index)]=id;pair[1-Number(index)]=other;save('pair',pair);dialog.close();if(detail){comparisonScenario=scenario;scrollMap.bandingkan=0;location.hash='bandingkan'}else compareView();break;
 }
});
draw();

