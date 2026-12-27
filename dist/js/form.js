/* M05: pure lead validation. No fetch, cookie or storage calls. */
(function(root){
  'use strict';
  const purposes=['community','resource','event'];
  const experiences=['new','under6m','6m2y','over2y'];
  function normalizePhone(value){
    let p=String(value||'').trim().replace(/[\s().-]/g,'');
    if(/^\+84\d{9}$/.test(p))p='0'+p.slice(3);
    else if(/^84\d{9}$/.test(p))p='0'+p.slice(2);
    return p;
  }
  function validate(raw,options={}){
    const value={name:String(raw.name||'').trim().replace(/\s+/g,' '),phone:normalizePhone(raw.phone),experience:String(raw.experience||''),purpose:String(raw.purpose||''),itemId:String(raw.item||''),source:String(raw.source||'website')};
    const errors={};
    if(value.name.length<2||value.name.length>100||!/[\p{L}]/u.test(value.name)||/[\u0000-\u001f\u007f]/.test(value.name))errors.name='Vui lòng nhập họ và tên hợp lệ.';
    if(!/^0[35789]\d{8}$/.test(value.phone))errors.phone='Nhập số di động Việt Nam hợp lệ, gồm 10 chữ số hoặc đầu +84.';
    if(!experiences.includes(value.experience))errors.experience='Vui lòng chọn kinh nghiệm Trading.';
    if(!purposes.includes(value.purpose))errors.purpose='Vui lòng chọn mục đích đăng ký.';
    if(value.purpose==='resource'&&!(options.resources||[]).includes(value.itemId))errors.item='Vui lòng chọn chủ đề tài liệu.';
    if(value.purpose==='event'&&!(options.events||[]).includes(value.itemId))errors.item='Vui lòng chọn sự kiện.';
    if(value.purpose==='community')value.itemId='';
    return {ok:Object.keys(errors).length===0,errors,value};
  }
  root.LadoForm={normalizePhone,validate};
})(typeof window!=='undefined'?window:globalThis);
