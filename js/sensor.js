/* Sensor/film gates. Dimensions are millimetres; see SENSOR-SOURCES.md. */
(function (root) {
  'use strict';
  const presets = [
    {id:'mini',name:'ARRI ALEXA Mini · Open Gate',width:28.25,height:18.17},
    {id:'mini-lf',name:'ARRI ALEXA Mini LF · Open Gate',width:36.70,height:25.54},
    {id:'gfx',name:'Fujifilm GFX · Full sensor',width:43.8,height:32.9},
    {id:'venice',name:'Sony VENICE · Full frame (nominal)',width:36,height:24},
    {id:'venice65',name:'Sony VENICE 2 / RIALTO 65 · Full sensor',width:53.75,height:35.83},
    {id:'alexa65',name:'ARRI ALEXA 65 · Open Gate',width:54.12,height:25.58},
    {id:'imax',name:'IMAX · 65mm 15-perf camera gate',width:70.41,height:52.63}
  ];
  function metrics(width,height,efl) {
    if (![width,height].every(x=>Number.isFinite(x)&&x>0&&x<=1000)) return null;
    const diagonal=Math.hypot(width,height), f=Math.abs(efl);
    const angle=size=>Number.isFinite(f)&&f>0?2*Math.atan(size/(2*f))*180/Math.PI:null;
    return {width,height,diagonal,aspect:width/height,crop:Math.hypot(36,24)/diagonal,hfov:angle(width),vfov:angle(height),dfov:angle(diagonal)};
  }
  function fields(width,height,unit='M') {
    const m=metrics(width,height,50);if(!m)throw Error('Invalid sensor dimensions');
    const scale={M:1,C:10,I:25.4}[unit];if(!scale)throw Error('Unknown lens unit');
    return [0,.5,1].map(f=>({x:0,y:f*m.diagonal/(2*scale),wt:1,vux:0,vlx:0,vuy:0,vly:0}));
  }
  function init(getLens,apply) {
    const el=id=>document.getElementById(id), select=el('sensorPreset'), w=el('sensorWidth'),h=el('sensorHeight');
    let summary=null;
    for(const preset of presets){const option=document.createElement('option');option.value=preset.id;option.textContent=preset.name;select.append(option);}
    const option=document.createElement('option');option.value='custom';option.textContent='Custom / Eigen formaat';select.append(option);
    function save(){try{localStorage.setItem('accuratelens-sensor',JSON.stringify({id:select.value,width:+w.value,height:+h.value}));}catch{}}
    function render(){
      const lens=getLens(), scale={M:1,C:10,I:25.4}[lens?.dim]||1;
      const m=metrics(+w.value,+h.value,summary?.efl*scale);
      el('sensorApply').disabled=!m||!lens||!summary;
      el('sensorError').textContent=m?'':'Enter a width and height greater than 0 and no larger than 1000 mm.';
      el('sensorMetrics').textContent=m?`${m.width.toFixed(2)} × ${m.height.toFixed(2)} mm · diagonal ${m.diagonal.toFixed(2)} mm · ${m.aspect.toFixed(2)}:1 · crop ${m.crop.toFixed(2)}× vs 36×24 mm`:'';
      el('sensorFov').textContent=m&&m.hfov!==null?`Approx. field of view H / V / D: ${m.hfov.toFixed(1)}° / ${m.vfov.toFixed(1)}° / ${m.dfov.toFixed(1)}° (rectilinear, infinity)`:'Load a valid lens to calculate the field of view.';
      const cv=el('sensorPreview'),ctx=cv.getContext('2d');const width=cv.clientWidth||300,ratio=window.devicePixelRatio||1;cv.width=width*ratio;cv.height=180*ratio;ctx.scale(ratio,ratio);ctx.clearRect(0,0,width,180);if(!m)return;
      const k=Math.min((width-36)/Math.max(m.width,36),140/Math.max(m.height,24));
      ctx.strokeStyle='#8a94a5';ctx.setLineDash([5,4]);ctx.strokeRect((width-36*k)/2,(180-24*k)/2,36*k,24*k);ctx.setLineDash([]);ctx.fillStyle='rgba(37,99,235,.12)';ctx.fillRect((width-m.width*k)/2,(180-m.height*k)/2,m.width*k,m.height*k);ctx.strokeStyle='#3b82f6';ctx.lineWidth=2;ctx.strokeRect((width-m.width*k)/2,(180-m.height*k)/2,m.width*k,m.height*k);
    }
    function choose(){const p=presets.find(p=>p.id===select.value);if(p){w.value=p.width;h.value=p.height;}el('sensorStatus').textContent='';save();render();document.dispatchEvent(new Event('accuratelens-sensor-change'));}
    select.addEventListener('change',choose);
    for(const input of [w,h])input.addEventListener('input',()=>{select.value='custom';el('sensorStatus').textContent='';save();render();document.dispatchEvent(new Event('accuratelens-sensor-change'));});
    el('sensorApply').addEventListener('click',()=>{const lens=getLens();if(!lens||!metrics(+w.value,+h.value,50)||!summary)return;try{const message=apply(fields(+w.value,+h.value,lens.dim));el('sensorStatus').textContent=message||'Analysis fields set to centre, 50% and 100% of the sensor half-diagonal. Undo restores the previous fields.';}catch(error){el('sensorStatus').textContent='Sensor fields unchanged: '+error.message;}});
    select.value='mini';w.value=28.25;h.value=18.17;
    try{const saved=JSON.parse(localStorage.getItem('accuratelens-sensor'));if(saved&&metrics(saved.width,saved.height,50)&&(saved.id==='custom'||presets.some(p=>p.id===saved.id))){select.value=saved.id;w.value=saved.width;h.value=saved.height;}}catch{}
    window.addEventListener('resize',render);render();
    return {getConfiguration(){const m=metrics(+w.value,+h.value,50);return m?{id:select.value,name:presets.find(p=>p.id===select.value)?.name||"Custom",width:m.width,height:m.height}:null;},update(value){summary=value||null;render();}};
  }
  const api={presets,metrics,fields,init};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AccurateLensSensor=api;
})(typeof window!=='undefined'?window:globalThis);
