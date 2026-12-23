/* Reis Web Digital — comportamento padrão das demos premium.
   Uso: Reis.init({whats:'5561...', negocio:'Nome', precos:true})
   Cards: <button class="reis-add" data-name="Degradê" data-price="45">Adicionar</button>
   Sem preço do cliente: data-price omitido e texto "consultar no WhatsApp". */
window.Reis=(function(){
  var cart=[],day=null,time=null,cfg={whats:'5500000000000',negocio:'Negócio'};
  var fmt=function(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})};
  function renderCart(){
    var box=document.getElementById('reis-cart-items'),tot=document.getElementById('reis-cart-total'),
        cnt=document.getElementById('reis-cart-count');
    if(cnt)cnt.textContent=cart.length;
    if(!box)return;
    box.innerHTML=cart.length?cart.map(function(i){
      return '<li><span>'+i.name+'</span><span>'+(i.price!=null?fmt(i.price):'consultar')+'</span></li>';
    }).join(''):'<li class="reis-empty">Nenhum serviço selecionado ainda.</li>';
    var sum=cart.reduce(function(s,i){return s+(i.price||0)},0);
    if(tot)tot.textContent=cart.some(function(i){return i.price==null})?'a confirmar':fmt(sum);
    var btn=document.getElementById('reis-finish');
    if(btn)btn.disabled=!(cart.length&&day&&time);
    var hint=document.getElementById('reis-finish-hint');
    if(hint)hint.textContent=!cart.length?'Escolha um serviço no catálogo para liberar o agendamento.':
      !day?'Agora escolha o dia.':!time?'Agora escolha o horário.':'Tudo pronto — toque em finalizar.';
  }
  function buildCalendar(){
    var dbox=document.getElementById('reis-days'),tbox=document.getElementById('reis-times');
    if(!dbox||!tbox)return;
    var dias=['dom','seg','ter','qua','qui','sex','sáb'],added=0,d=new Date();
    while(added<7){d.setDate(d.getDate()+1);if(d.getDay()===0)continue;
      var label=dias[d.getDay()]+' '+String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');
      var b=document.createElement('button');b.type='button';b.className='reis-chip';b.textContent=label;b.dataset.v=label;
      (function(btn){btn.onclick=function(){day=btn.dataset.v;
        dbox.querySelectorAll('.reis-chip').forEach(function(c){c.classList.toggle('sel',c===btn)});renderCart()};})(b);
      dbox.appendChild(b);added++;}
    ['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00'].forEach(function(h,i){
      var b=document.createElement('button');b.type='button';b.className='reis-chip';b.textContent=h;
      if(i%4===2){b.disabled=true;b.title='Ocupado (demonstração)';}
      b.onclick=function(){time=h;tbox.querySelectorAll('.reis-chip').forEach(function(c){c.classList.toggle('sel',c===b)});renderCart()};
      tbox.appendChild(b);});
  }
  function finish(){
    var nome=(document.getElementById('reis-name')||{}).value||'';
    var linhas=cart.map(function(i){return '• '+i.name+(i.price!=null?' — '+fmt(i.price):'')}).join('\n');
    var msg='Olá, '+cfg.negocio+'! Quero agendar:\n'+linhas+'\nDia: '+day+' às '+time+(nome?'\nNome: '+nome:'');
    if(cfg.demo){alert('Demonstração Reis Web Digital\n\nNo site do cliente, este botão abre o WhatsApp dele com esta mensagem pronta:\n\n'+msg);return;}
    window.open('https://wa.me/'+cfg.whats+'?text='+encodeURIComponent(msg),'_blank');
  }
  return{init:function(o){Object.assign(cfg,o||{});
    document.querySelectorAll('.reis-add').forEach(function(b){
      b.onclick=function(){
        var item={name:b.dataset.name,price:b.dataset.price?parseFloat(b.dataset.price):null};
        var idx=cart.findIndex(function(i){return i.name===item.name});
        if(idx>=0){cart.splice(idx,1);b.classList.remove('added');b.textContent='Adicionar';}
        else{cart.push(item);b.classList.add('added');b.textContent='Selecionado ✓';}
        renderCart();};});
    buildCalendar();renderCart();
    var f=document.getElementById('reis-finish');if(f)f.onclick=finish;
    var w=document.querySelector('.reis-whats');
    if(w&&cfg.demo){w.href='#agendar';w.removeAttribute('target');}
    else if(w)w.href='https://wa.me/'+cfg.whats+'?text='+encodeURIComponent('Olá, '+cfg.negocio+'! Vi o site e quero mais informações.');
  }};
})();
