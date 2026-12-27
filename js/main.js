'use strict';
const data=window.LADO;
const icons={
book:'<path d="M12 7c-3-3-6-4-10-3v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 3v14"/>',
shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-3-12a4 4 0 0 1 0 8"/><circle cx="9" cy="7" r="4"/>',
chart:'<path d="M3 3v18h18M7 15l4-4 4 3 6-8M17 6h4v4"/>',
video:'<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-4v12l-6-4"/>',
tools:'<path d="M4 21V13m5 8V3m6 18V10m5 11V6"/><path d="M2 13h4M7 7h4m2 3h4m1-4h4"/>',
mentor:'<circle cx="10" cy="7" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h6m2 3 2 2 5-5"/>',
message:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H3l2.1-4.2A8.5 8.5 0 1 1 21 11.5Z"/>'
};
function icon(n){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(icons[n]||icons.book)+'</svg>'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
document.querySelector('#service-grid').innerHTML=data.services.map(s=>`<article class="service-card"><span class="service-icon">${icon(s.icon)}</span><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p><button class="text-link" data-service="${esc(s.id)}">Tìm hiểu thêm</button></article>`).join('');
document.querySelector('#mentor-grid').innerHTML=data.mentors.map((m,i)=>`<article class="mentor-card"><img src="${esc(m.image)}" alt="Avatar trung tính" loading="lazy" width="400" height="400"><div class="mentor-info"><h3>${esc(m.name)}</h3><small>${esc(m.role)}</small><p>${esc(m.bio)}</p><button class="text-link" data-mentor="${i}">Xem hồ sơ</button></div></article>`).join('');
document.querySelector('#resource-grid').innerHTML=data.resources.map(r=>`<article class="resource-card">${r.cover?`<img class="resource-cover" src="${esc(r.cover)}" alt="" loading="lazy">`:`<div class="book-cover" aria-hidden="true"><small>LADO CAPITAL</small><i>${icon('book')}</i><span>${esc(r.title)}</span></div>`}<div><span class="resource-level">${esc(r.level)}</span><h3>${esc(r.title)}</h3><p>${esc(r.description)}</p><div class="resource-actions"><button class="text-link" data-resource="${esc(r.id)}">Đọc trước</button><button class="text-link secondary-link" data-register="resource" data-item="${esc(r.id)}">Quan tâm</button></div></div></article>`).join('');
function eventStatus(e,now=Date.now()){const start=Date.parse(e.startAt),end=Date.parse(e.endAt);if(!Number.isFinite(start))return "Chưa có lịch công bố";if(now<start)return "Sắp diễn ra";if(Number.isFinite(end)&&now<=end)return "Đang diễn ra";return Number.isFinite(end)?"Đã kết thúc":"Đã đến giờ bắt đầu"}
function eventTime(e){if(!e.startAt||!Number.isFinite(Date.parse(e.startAt)))return "Thời gian sẽ được cập nhật";return new Intl.DateTimeFormat('vi-VN',{dateStyle:'full',timeStyle:'short',timeZone:'Asia/Ho_Chi_Minh'}).format(new Date(e.startAt))+" (GMT+7)"}
function renderEvents(){const root=document.querySelector('#event-grid');root.innerHTML=data.events.length?data.events.map(e=>`<article class="event-card"><div class="event-visual"><img src="${esc(e.image)}" alt="" loading="lazy" width="850" height="550"><div><span>LADO CAPITAL</span><strong>ZOOM<br>THỰC CHIẾN</strong></div></div><div class="event-copy"><span class="status">${eventStatus(e)}</span><h3>${esc(e.title)}</h3><p>${esc(e.description)}</p><div class="event-meta"><span>${esc(eventTime(e))}</span><span>${esc(e.format)}</span>${e.speaker?`<span>Mentor: ${esc(e.speaker)}</span>`:''}</div><div class="event-actions"><button class="btn outline" data-event="${esc(e.id)}">Xem chương trình</button>${eventStatus(e)==="Đã kết thúc"?'':`<button class="btn primary" data-register="event" data-source="events" data-item="${esc(e.id)}">Đăng ký quan tâm</button>`}</div></div></article>`).join(''):'<p class="empty-state">Chưa có lịch sự kiện mới.</p>'}
renderEvents();
const testimonials=data.testimonials.filter(t=>t.approved===true&&t.quote&&t.name);
if(testimonials.length){document.querySelector('#testimonials').hidden=false;document.querySelector('#testimonial-grid').innerHTML=testimonials.map(t=>`<article class="testimonial-card"><blockquote>${esc(t.quote)}</blockquote><strong>${esc(t.name)}</strong>${t.date?`<small>${esc(t.date)}</small>`:''}</article>`).join('')}
document.querySelector('#faq-list').innerHTML=data.faq.map(([q,a])=>`<details class="faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
let filter="Tất cả";
function renderActivities(){document.querySelector('#filters').innerHTML=["Tất cả",...new Set(data.activities.map(a=>a.category))].map(c=>`<button class="filter" aria-pressed="${filter===c}" data-filter="${esc(c)}">${esc(c)}</button>`).join('');document.querySelector('#activity-grid').innerHTML=data.activities.map((a,i)=>({a,i})).filter(({a})=>filter==="Tất cả"||a.category===filter).map(({a,i})=>`<button class="activity-card" data-activity="${i}"><img src="${esc(a.image)}" alt="${esc(a.title)}" width="850" height="550" loading="lazy"><span class="activity-text"><strong>${esc(a.title)}</strong><small>${esc(a.description)}</small></span></button>`).join('')}
renderActivities();
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Mở menu')}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Đóng menu')}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('.nav-wrap'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}})},{rootMargin:'-22% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(s=>obs.observe(s))}
const dialog=document.querySelector('#modal'),content=document.querySelector('#modal-content');let previousFocus,registrationPending=false;
function closeDialog(){if(!registrationPending)dialog.close()}
dialog.addEventListener('cancel',e=>{if(registrationPending)e.preventDefault()});
function show(html){activeGallery=null;closeMenu();if(!dialog.open)previousFocus=document.activeElement;content.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';document.querySelector('.mobile-bar').style.visibility='hidden';const title=content.querySelector('#modal-title');if(title){title.tabIndex=-1;title.focus({preventScroll:true})}}
dialog.addEventListener('close',()=>{activeGallery=null;document.body.style.overflow='';document.querySelector('.mobile-bar').style.visibility='';previousFocus?.focus();content.innerHTML=''});
dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog()});
const purposeTitles={community:"Tham gia cộng đồng",resource:"Đăng ký quan tâm tài liệu",event:"Đăng ký quan tâm Zoom"};
const experienceOptions=[["new","Chưa từng giao dịch"],["under6m","Dưới 6 tháng"],["6m2y","6 tháng – 2 năm"],["over2y","Trên 2 năm"]];
function availableEvents(){return data.events.filter(e=>eventStatus(e)!=="Đã kết thúc")}
function optionsFor(purpose,item){
 if(purpose==="community")return "";
 const list=purpose==="resource"?data.resources:availableEvents();
 const label=purpose==="resource"?"Chủ đề tài liệu":"Sự kiện quan tâm";
 return `<label for="lead-item">${label} *</label><select id="lead-item" name="item" aria-describedby="error-item" required>${list.length?list.map(r=>`<option value="${esc(r.id)}" ${r.id===item?'selected':''}>${esc(r.title)}</option>`).join(''):'<option value="">Chưa có sự kiện</option>'}</select><span class="field-error" id="error-item"></span>`;
}
function register(purpose="community",item="",source="website"){
 if(!purposeTitles[purpose])purpose="community";
 const live=window.LadoTransport.live(data.config);
 show(`<h2 id="modal-title">${purposeTitles[purpose]}</h2><p>Để lại thông tin để kết nối với LADO Capital.</p>
 ${live?'<p class="lead-purpose-note">Thông tin dùng để liên hệ và hỗ trợ yêu cầu đăng ký của bạn.</p>':'<div class="demo-note">Bản thử nghiệm: chỉ kiểm tra biểu mẫu, không gửi hoặc lưu thông tin. Vui lòng sử dụng dữ liệu thử.</div>'}
 <form id="lead-form" novalidate>
 <div class="lead-trap" aria-hidden="true"><label for="lead-website">Website</label><input id="lead-website" name="website" tabindex="-1" autocomplete="off"></div>
 <div class="form-field"><label for="lead-purpose">Mục đích đăng ký</label><select id="lead-purpose" name="purpose">${Object.entries(purposeTitles).map(([key,label])=>`<option value="${key}" ${key===purpose?'selected':''}>${esc(label)}</option>`).join('')}</select></div>
 <div id="lead-item-wrap" class="form-field">${optionsFor(purpose,item)}</div>
 <div class="form-field"><label for="lead-name">Họ và tên *</label><input id="lead-name" name="name" required maxlength="100" autocomplete="name" placeholder="Nhập họ và tên" aria-describedby="error-name"><span class="field-error" id="error-name"></span></div>
 <div class="form-field"><label for="lead-phone">Số điện thoại / Zalo *</label><input id="lead-phone" name="phone" type="tel" inputmode="tel" required maxlength="24" autocomplete="tel" placeholder="Nhập số điện thoại" aria-describedby="error-phone"><span class="field-error" id="error-phone"></span></div>
 <div class="form-field"><label for="lead-experience">Kinh nghiệm Trading</label><select id="lead-experience" name="experience" aria-describedby="error-experience">${experienceOptions.map(([key,label])=>`<option value="${key}">${label}</option>`).join('')}</select><span class="field-error" id="error-experience"></span></div>
 <button class="btn primary" type="submit">Đăng ký ngay</button>
 <div class="form-result" role="status" aria-live="polite"></div></form>`);
 const form=document.querySelector('#lead-form');
 const itemWrap=form.querySelector('#lead-item-wrap');
 form.elements.purpose.addEventListener('change',()=>{const p=form.elements.purpose.value;document.querySelector('#modal-title').textContent=purposeTitles[p];itemWrap.innerHTML=optionsFor(p,"");form.querySelector('.form-result').textContent='';form.querySelector('.form-result').classList.remove('is-error');});
 function clearError(name){const el=form.elements.namedItem(name);if(el)el.removeAttribute('aria-invalid');const message=form.querySelector('#error-'+name);if(message)message.textContent=''}
 form.addEventListener('input',e=>{clearError(e.target.name);form.querySelector('.form-result').textContent=''});
 let pending=false,lastPayload='',lastId='';
 form.addEventListener('submit',async e=>{
   e.preventDefault();if(pending)return;
   for(const name of ["name","phone","experience","purpose","item"])clearError(name);
   const values=Object.fromEntries(new FormData(form));values.source=source;
   if(values.website){form.querySelector('.form-result').textContent='Không thể gửi đăng ký. Vui lòng kiểm tra lại.';form.querySelector('.form-result').classList.add('is-error');return;}
   const checked=window.LadoForm.validate(values,{resources:data.resources.map(r=>r.id),events:availableEvents().map(e=>e.id)});
   if(!checked.ok){
     for(const [name,message] of Object.entries(checked.errors)){const field=form.elements.namedItem(name),error=form.querySelector('#error-'+name);if(field)field.setAttribute('aria-invalid','true');if(error)error.textContent=message;}
     form.querySelector('.form-result').textContent='Vui lòng kiểm tra các trường được đánh dấu.';form.querySelector('.form-result').classList.add('is-error');
     form.querySelector('[aria-invalid="true"]')?.focus();return;
   }
   const selected=checked.value.purpose;
   const result=form.querySelector('.form-result'),submit=form.querySelector('[type="submit"]');
   if(live){
     const payload=JSON.stringify(checked.value);
     if(lastPayload!==payload){lastPayload=payload;lastId=window.LadoTransport.requestId();}
     pending=true;registrationPending=true;dialog.querySelector('.close').disabled=true;form.setAttribute('aria-busy','true');submit.textContent='Đang gửi…';
     Array.from(form.elements).forEach(el=>el.disabled=true);
     result.classList.remove('is-error');result.textContent='Đang kết nối, vui lòng giữ cửa sổ này.';
     try{await window.LadoTransport.send(data.config,checked.value,lastId);}
     catch(err){
       result.textContent=err.code==='RATE_LIMIT'?'Bạn vừa gửi đăng ký hoặc hệ thống đang nhận nhiều yêu cầu. Vui lòng thử lại sau ít nhất 1 phút.':'Chưa xác nhận được đăng ký. Vui lòng thử lại với cùng thông tin.';
       result.classList.add('is-error');
       return;
     }finally{pending=false;registrationPending=false;dialog.querySelector('.close').disabled=false;form.removeAttribute('aria-busy');Array.from(form.elements).forEach(el=>el.disabled=false);submit.textContent='Đăng ký ngay';}
   }
   if(!form.isConnected)return;
   form.reset();
   show(`<div class="registration-success" role="status"><span class="success-icon">${icon('shield')}</span><h2 id="modal-title">${live?'Đăng ký thành công':'Kiểm tra đăng ký thành công'}</h2><p>${live?'LADO Capital đã nhận được đăng ký của bạn.':'Thông tin đã hợp lệ. Đây là bản thử nghiệm, chưa gửi hoặc lưu bất kỳ dữ liệu nào.'}</p><div class="event-actions"><button class="btn primary" data-close>Hoàn tất</button><button class="btn outline" data-register="${esc(selected)}">Đăng ký khác</button></div></div>`);
 });
}
let activeGallery=null;
function gallery(i){
 const visible=data.activities.map((a,index)=>({a,index})).filter(({a})=>filter==="Tất cả"||a.category===filter);
 const current=visible.findIndex(x=>x.index===i);
 if(current<0)return;
 const a=visible[current].a;
 const prev=visible[(current+visible.length-1)%visible.length].index,next=visible[(current+1)%visible.length].index;
 show(`<h2 id="modal-title">${esc(a.title)}</h2><img src="${esc(a.image)}" alt="${esc(a.title)}"><p>${esc(a.description)}</p><p>${esc(a.details||"")}</p><div class="gallery-controls"><button class="btn outline" data-activity="${prev}" ${visible.length<2?'disabled':''}>Ảnh trước</button><span class="gallery-position" aria-live="polite">${current+1}/${visible.length}</span><button class="btn outline" data-activity="${next}" ${visible.length<2?'disabled':''}>Ảnh tiếp</button></div>`);
 activeGallery={prev,next,count:visible.length};
}
document.addEventListener('keydown',e=>{if(!dialog.open||!activeGallery||activeGallery.count<2)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();gallery(e.key==='ArrowLeft'?activeGallery.prev:activeGallery.next)}});
function validContactUrl(url){try{const parsed=new URL(url);return parsed.protocol==='https:'?parsed.href:''}catch{return ''}}
const contactLinks=[["Zalo",validContactUrl(data.config.zaloUrl)],["Facebook",validContactUrl(data.config.facebookUrl)],["TikTok",validContactUrl(data.config.tiktokUrl)]].filter(([,url])=>url);
if(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.config.email||''))contactLinks.push(["Email","mailto:"+data.config.email]);
function contactMarkup(){return contactLinks.map(([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`).join('')}
if(contactLinks.length)document.querySelector('#footer-contact').innerHTML=contactMarkup();
function showContact(){show(`<h2 id="modal-title">Liên hệ LADO Capital</h2>${contactLinks.length?`<div class="contact-list">${contactMarkup()}</div>`:'<p>Kênh liên hệ chính thức chưa được cập nhật.</p>'}<button class="btn primary" data-register="community">Tham gia cộng đồng</button>`)}
function resourcePreview(id){const r=data.resources.find(r=>r.id===id);if(!r)return;show(`<h2 id="modal-title">${esc(r.title)}</h2><p class="resource-level">${esc(r.level)} · Kiến thức nhập môn</p><div class="lesson-list">${r.points.map(([title,body])=>`<section><h3>${esc(title)}</h3><p>${esc(body)}</p></section>`).join('')}</div><div class="lesson-exercise"><h3>Bài tập tự kiểm tra</h3><p>${esc(r.exercise)}</p></div><div class="event-actions">${r.file?`<a class="btn outline" href="${esc(r.file)}" download>Tải tài liệu</a>`:''}<button class="btn primary" data-register="resource" data-source="resources" data-item="${esc(r.id)}">Đăng ký quan tâm</button></div>`)}
function eventPreview(id){const e=data.events.find(e=>e.id===id);if(!e)return;show(`<h2 id="modal-title">${esc(e.title)}</h2><p>${esc(eventTime(e))} · ${esc(e.format)}</p><h3>Nội dung dự kiến</h3><ul>${e.agenda.map(t=>'<li>'+esc(t)+'</li>').join('')}</ul>${eventStatus(e)==="Đã kết thúc"?'':`<button class="btn primary" data-register="event" data-source="events" data-item="${esc(e.id)}">Đăng ký quan tâm</button>`}`)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('close'in d){closeDialog();return}if(d.register){register(d.register,d.item,d.source||b.closest('section')?.id||'website');return}if('contact'in d){showContact();return}if(d.resource){resourcePreview(d.resource);return}if(d.event){eventPreview(d.event);return}if(d.service){const s=data.services.find(s=>s.id===d.service);show(`<h2 id="modal-title">${esc(s.title)}</h2><p>${esc(s.description)}</p><ul>${s.details.map(t=>'<li>'+esc(t)+'</li>').join('')}</ul><button class="btn primary" data-register="community">Đăng ký tìm hiểu</button>`);return}if('mentor'in d){const m=data.mentors[Number(d.mentor)];show(`<h2 id="modal-title">${esc(m.name)}</h2><div class="profile-detail"><img src="${esc(m.image)}" alt="Ảnh hồ sơ"><div><p>${esc(m.role)}</p><p>${esc(m.bio)}</p>${m.experience?`<p>${esc(m.experience)}</p>`:''}${m.specialties.length?`<ul>${m.specialties.map(x=>"<li>"+esc(x)+"</li>").join("")}</ul>`:''}</div></div><button class="btn primary" data-register="community">Tìm hiểu cộng đồng</button>`);return}if(d.filter){filter=d.filter;renderActivities();document.querySelectorAll('[data-filter]').forEach(f=>{if(f.dataset.filter===filter)f.focus()});return}if('activity'in d)gallery(Number(d.activity))});
