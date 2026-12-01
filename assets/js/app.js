/* Futebol.Feira — site estático (sem dependências) */
try{var d=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});document.getElementById('date').textContent=d.charAt(0).toUpperCase()+d.slice(1)}catch(e){}

(function(){
 var b=document.getElementById('burger'),p=document.getElementById('panel');
 var h=document.querySelector('header');
 function place(){p.style.top=h.getBoundingClientRect().bottom+'px'}
 function set(o){if(o)place();p.hidden=!o;document.body.style.overflow=o?'hidden':'';b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')}
 window.addEventListener('resize',function(){if(!p.hidden)place()});
 b.addEventListener('click',function(){set(p.hidden)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
 p.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
 var q=document.getElementById('q'),none=document.getElementById('none');
 var items=document.querySelectorAll('main a.row,main a.box,main a.lead');
 var secs=document.querySelectorAll('main section');
 function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
 q.addEventListener('input',function(){
  var t=norm(q.value.trim()),shown=0;
  items.forEach(function(a){var m=!t||norm(a.textContent).indexOf(t)>-1;a.hidden=!m;if(m)shown++});
  secs.forEach(function(s){var r=s.querySelectorAll('a.row'),any=false;r.forEach(function(a){if(!a.hidden)any=true});s.hidden=!!t&&r.length>0&&!any||(!!t&&r.length===0)});
  none.hidden=!t||shown>0;
 });
})();

(function(){
var ORIG='https://www.futebol.feira.br/';
var A={
'o-estagiario-se-empolgou-o-futebol-feira-errou-mas-segue-o-baba':['Errata','O estagiário se empolgou, o Futebol.Feira errou, mas segue o baba!',''],
'flu-de-feira-conhece-adversarios-da-copa-sao-paulo-de-2027-confira-os-integrantes-do-grupo-e-a-sede':['Flu de Feira','Flu de Feira conhece adversários da Copa São Paulo de 2027; confira os integrantes do grupo e a sede',''],
'flu-de-feira-x-feira-fc-dois-representantes-de-feira-de-santana-na-elite-do-baiano-o-que-esperar-dos-clubes-em-2027':['Flu x Feira FC','Flu de Feira x Feira FC: dois representantes de Feira de Santana na elite do Baiano; o que esperar dos clubes em 2027?',''],
'everton-ribeiro-deve-deixar-o-bahia-ao-fim-da-temporada-e-nao-deve-permanecer-no-clube-em-2027':['Bahia','Éverton Ribeiro deve deixar o Bahia ao fim da temporada e não deve permanecer no clube em 2027',''],
'bahia-vence-o-botafogo-no-rio-de-janeiro-e-garante-vaga-na-libertadores-de-2027':['Bahia','Bahia vence o Botafogo no Rio de Janeiro e garante vaga na Libertadores de 2027',''],
'feira-fc-apresenta-grupo-de-goleiros-para-a-temporada-2027-com-experiencia-continuidade-e-valorizacao-da-base':['Feira FC','Feira FC apresenta grupo de goleiros para a temporada 2027 com experiência, continuidade e valorização da base',''],
'finais-no-joia-da-princesa-definem-bahia-campeao-sub-17-e-vitoria-campeao-sub-15':['Joia da Princesa','Finais no Joia da Princesa definem Bahia campeão Sub-17 e Vitória campeão Sub-15','Os confrontos movimentaram o futebol de base e definiram os campeões estaduais das duas categorias.'],
'feira-fc-confirma-permanencia-de-yuri-merlim-e-gilberto-para-a-temporada-2027':['Feira FC','Feira FC confirma permanência de Yuri Merlim e Gilberto para a temporada 2027',''],
'intermunicipal-goleiro-de-tucano-revela-que-rejeitou-proposta-de-r-40-mil-para-sofrer-gols-e-prejudicar-a-equipe':['Intermunicipal','INTERMUNICIPAL: Goleiro de Tucano revela que rejeitou proposta de R$ 40 mil para sofrer gols e prejudicar a equipe',''],
'intermunicipal-2026-itapetinga-e-tucano-decidem-o-titulo-da-competicao':['Intermunicipal','INTERMUNICIPAL 2026: Itapetinga e Tucano decidem o título da competição','As seleções começam a decisão na próxima semana.'],
'vitoria-perde-para-o-santos-e-deixa-decisao-por-vaga-na-sul-americana-para-a-ultima-rodada':['Vitória','Vitória perde para o Santos e deixa decisão por vaga na Sul-Americana para a última rodada','O rubro-negro decide a vaga na última rodada.'],
'brasileirao-corinthians-encaminha-permanencia-e-gauchos-fazem-contas':['Esportes','Brasileirão: Corinthians encaminha permanência e gaúchos fazem contas','A 37ª e penúltima rodada do Campeonato Brasileiro terminou com um novo cenário na parte de baixo da tabela.'],
'flamengo-empata-com-coritiba-e-pedro-vira-artilheiro-do-brasileirao':['Esportes','Flamengo empata com Coritiba e Pedro vira artilheiro do Brasileirão','Com o título brasileiro deste ano já garantido, o Flamengo ainda persegue outras marcas.']
};
/* ---- dados do site ---- */
[['lucas-pinheiro-fatura-mais-uma-etapa-da-copa-do-mundo-de-esqui-alpino','Esportes','Lucas Pinheiro fatura mais uma etapa da Copa do Mundo de esqui alpino'],
 ['venda-de-ingressos-da-copa-do-mundo-feminina-comeca-nesta-terca-feira','Esportes','Venda de ingressos da Copa do Mundo Feminina começa nesta terça-feira'],
 ['alison-dos-santos-e-eleito-atleta-do-ano-pela-federacao-de-atletismo','Esportes','Alison dos Santos é eleito Atleta do Ano pela federação de atletismo'],
 ['ultima-rodada-define-classificados-as-quartas-da-copinha-f-petrobras','Esportes','Última rodada define classificados às quartas da Copinha F Petrobras'],
 ['joia-da-princesa-recebe-as-finais-do-campeonato-baiano-sub-15-e-sub-17-neste-sabado','Joia da Princesa','Joia da Princesa recebe as finais do Campeonato Baiano Sub-15 e Sub-17 neste sábado']
].forEach(function(x){A[x[0]]=[x[1],x[2],'']});
A['flu-de-feira-conhece-adversarios-da-copa-sao-paulo-de-2027-confira-os-integrantes-do-grupo-e-a-sede'][2]='O Fluminense de Feira foi sorteado no Grupo 26 da Copinha 2027, com Juventude-RS, Sfera-SP e São Paulo-AP. Os jogos da chave serão em Santana de Parnaíba (SP).';
var SP=[
 {n:'Prefeitura de Feira de Santana',s:'prefeitura-de-feira-de-santana',i:'2026/11/prefeitura-de-feira-de-santana.gif'},
 {n:'Bruno Sky',s:'bruno-sky',i:'2026/04/bruno-sky1777377538.png'},
 {n:'Chef de Bolso',s:'chef-de-bolso',i:'2026/06/chef-de-bolso1781527855.jpg'},
 {n:'Escola Monte Horebe',s:'escola-monte-horebe'},
 {n:'King Pizzaria & Choperia',s:'king-pizzaria-38-choperia-135'}
],PSL={};SP.forEach(function(p){PSL[p.s]=p});
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* links internos */
document.querySelectorAll('a[href]').forEach(function(a){
 var h=a.getAttribute('href');
 if(h.indexOf(ORIG+'noticia/')===0){var s=h.slice((ORIG+'noticia/').length);if(A[s])a.setAttribute('href','#noticia-'+s)}
 else if(h===ORIG+'entrar')a.setAttribute('href','#entrar');
 else if(h===ORIG+'cadastrar')a.setAttribute('href','#cadastrar');
 else if(h==='https://www.futebol.feira.br'||h===ORIG||h===ORIG+'home')a.setAttribute('href','#inicio');
 else if(h.indexOf(ORIG)===0){
  var m=h.slice(ORIG.length),T={futebol:'futebol',sobre:'sobre',contato:'contato',faq:'faq','termos-de-uso-e-privacidade':'termos',farmacias:'farmacias',painel:'conta',noticias:'noticias'};
  if(T[m])a.setAttribute('href','#'+T[m]);
  else if(m.indexOf('noticias/')===0)a.setAttribute('href','#categoria-'+m.slice(9));
  else if(m.indexOf('parceiro/')===0&&PSL[m.slice(9)])a.setAttribute('href','#parceiro-'+m.slice(9));
 }
});

/* armazenamento (com fallback em memória) */
var mem={};
function get(k){try{var v=localStorage.getItem(k);return v?JSON.parse(v):null}catch(e){return mem[k]||null}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){mem[k]=v}}
function del(k){try{localStorage.removeItem(k)}catch(e){delete mem[k]}}
function hash(s){
 if(window.crypto&&crypto.subtle&&window.TextEncoder){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')})}
 var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return Promise.resolve('d'+h);
}
function session(){return get('ff_session')}
function header(){
 var b=document.querySelector('.bar .btn.o'),s=session();
 if(s){b.textContent=s.name.split(' ')[0];b.setAttribute('href','#conta')}
 else{b.textContent='Entrar';b.setAttribute('href','#entrar')}
}

/* capas das notícias (imagens do site original) */
var CV={},PEND={};
function cover(sl,cb){
 if(CV[sl]){cb(CV[sl]);return}
 if(CV[sl]===false)return;
 if(PEND[sl]){PEND[sl].push(cb);return}
 PEND[sl]=[cb];
 var base=ORIG+'uploads/images/',c=['jpg','png','webp','jpeg'].map(function(e){return 'assets/img/noticias/'+sl+'.'+e});
 ['jpg','png','webp','jpeg'].forEach(function(e){['2026/11','2026/12','2026/10'].forEach(function(m){c.push(base+m+'/'+sl+'.'+e)})});
 (function t(i){
  if(i>=c.length){CV[sl]=false;delete PEND[sl];return}
  var im=new Image();im.referrerPolicy='no-referrer';
  im.onload=function(){CV[sl]=c[i];PEND[sl].forEach(function(f){f(c[i])});delete PEND[sl]};
  im.onerror=function(){t(i+1)};
  im.src=c[i];
 })(0);
}
function slugOf(a){var h=a.getAttribute('href')||'';return h.indexOf('#noticia-')===0?h.slice(9):null}
function enhance(root){
 root.querySelectorAll('a.lead,a.box,a.row').forEach(function(a){
  var sl=slugOf(a);
  if(!sl||!A[sl]||a.dataset.cv||a.querySelector('.n'))return;
  a.dataset.cv='1';
  cover(sl,function(u){
   var i=new Image();i.alt='';i.referrerPolicy='no-referrer';i.src=u;
   if(a.classList.contains('lead')){i.className='cv';a.insertBefore(i,a.firstChild);a.classList.add('has');return}
   i.className='th';i.loading='lazy';
   var tx=document.createElement('div');tx.className='tx';
   while(a.firstChild)tx.appendChild(a.firstChild);
   if(a.classList.contains('box')){a.appendChild(tx);a.appendChild(i)}else{a.appendChild(i);a.appendChild(tx)}
   a.classList.add('has');
  });
 });
}
function artCover(sl){
 cover(sl,function(u){var w=document.querySelector('.acvw');if(!w)return;w.querySelector('img').src=u;w.hidden=false});
}

/* views */
function article(slug){
 var a=A[slug];if(!a)return null;
 var more=Object.keys(A).filter(function(k){return k!==slug}).slice(0,5).map(function(k){
  return '<a class="row" href="#noticia-'+k+'"><span class="k">'+esc(A[k][0])+'</span><b>'+esc(A[k][1])+'</b></a>'}).join('');
 return '<article class="art"><a class="back" href="#inicio">← Início</a>'+
 '<div><span class="k" style="display:block;margin-top:24px">'+esc(a[0])+'</span><h1>'+esc(a[1])+'</h1></div>'+
 '<p class="meta">Por Futebol Feira</p>'+
 '<div class="acvw" hidden><img class="acv" alt="" referrerpolicy="no-referrer"><p class="cap">Imagem de capa: Futebol.Feira</p></div>'+
 (a[2]?'<p class="lede">'+esc(a[2])+'</p>':'')+
 '<div class="note" style="margin-top:28px"><p>Esta é uma versão resumida. O texto completo da matéria está no site oficial do Futebol.Feira.</p><a class="btn" href="'+ORIG+'noticia/'+slug+'" target="_blank" rel="noopener">Ler matéria completa</a></div>'+
 '<div class="more"><h2>Leia também</h2><div style="border-top:1px solid var(--line)">'+more+'</div></div></article>';
}
function field(id,label,type,ac){return '<div class="field"><label for="'+id+'">'+label+'</label><input id="'+id+'" type="'+type+'" autocomplete="'+ac+'" required></div>'}
function login(){
 return '<div class="auth"><div class="box2"><h1>Entrar</h1><p class="hint">Acesse matérias exclusivas e seus classificados.</p>'+
 '<form id="f" novalidate>'+field('em','E-mail','email','email')+field('pw','Senha','password','current-password')+
 '<p class="err" id="err" role="alert"></p><button class="btn" type="submit">Entrar</button></form>'+
 '<p class="alt">Não tem conta? <a href="#cadastrar">Criar minha conta</a></p></div>'+
 '<p class="hint" style="margin-top:16px;text-align:center">Demonstração: os dados ficam apenas neste navegador.</p></div>';
}
function signup(){
 return '<div class="auth"><div class="box2"><h1>Criar conta</h1><p class="hint">Leia matérias exclusivas, anuncie classificados e muito mais.</p>'+
 '<form id="f" novalidate>'+field('nm','Nome','text','name')+field('em','E-mail','email','email')+field('pw','Senha (mínimo 6 caracteres)','password','new-password')+field('pw2','Confirmar senha','password','new-password')+
 '<p class="err" id="err" role="alert"></p><button class="btn" type="submit">Criar minha conta</button></form>'+
 '<p class="alt">Já tem conta? <a href="#entrar">Entrar</a></p></div>'+
 '<p class="hint" style="margin-top:16px;text-align:center">Demonstração: os dados ficam apenas neste navegador.</p></div>';
}
function account(s){
 return '<div class="auth"><div class="box2"><h1>Olá, '+esc(s.name.split(' ')[0])+'</h1><p class="hint" style="margin-bottom:0">'+esc(s.email)+'</p>'+
 '<div class="acc"><a class="btn" href="#inicio">Ir para as notícias</a><button class="btn" id="out" style="background:none;color:var(--ink);border:1px solid var(--line)">Sair</button></div></div></div>';
}
function bindForm(mode){
 var f=$('f'),err=$('err');
 function fail(m){err.textContent=m}
 f.addEventListener('submit',function(e){
  e.preventDefault();fail('');
  var em=$('em').value.trim().toLowerCase(),pw=$('pw').value,users=get('ff_users')||{};
  if(!/^\S+@\S+\.\S+$/.test(em))return fail('Digite um e-mail válido.');
  if(mode==='login'){
   if(!pw)return fail('Digite sua senha.');
   var u=users[em];if(!u)return fail('E-mail ou senha incorretos.');
   hash(em+':'+pw).then(function(h){
    if(h!==u.h)return fail('E-mail ou senha incorretos.');
    set('ff_session',{name:u.name,email:em});header();location.hash='#conta';
   });
  }else{
   var nm=$('nm').value.trim();
   if(nm.length<2)return fail('Digite seu nome.');
   if(pw.length<6)return fail('A senha precisa ter pelo menos 6 caracteres.');
   if(pw!==$('pw2').value)return fail('As senhas não são iguais.');
   if(users[em])return fail('Já existe uma conta com este e-mail.');
   hash(em+':'+pw).then(function(h){
    users[em]={name:nm,h:h};set('ff_users',users);
    set('ff_session',{name:nm,email:em});header();location.hash='#conta';
   });
  }
 });
 var first=f.querySelector('input');if(first)first.focus({preventScroll:true});
}

/* ---- guias do site ---- */
var CATS=[['futebol-baiano','Futebol Baiano'],['intermunicipal','Intermunicipal'],['amador','Amador'],['futsal','Futsal'],['esportes','Esportes'],['automobilismo','Automobilismo'],['tenis','Tênis'],['volei','Vôlei'],['basquete','Basquete'],['mma','MMA'],['poker','Poker']];
var CM={'Bahia':'futebol-baiano','Vitória':'futebol-baiano','Feira FC':'futebol-baiano','Flu de Feira':'futebol-baiano','Flu x Feira FC':'futebol-baiano','Joia da Princesa':'futebol-baiano','Intermunicipal':'intermunicipal','Esportes':'esportes'};
var INFO={
 sobre:['Sobre','O Futebol.Feira reúne notícias sobre o futebol feirense, baiano e nacional.','sobre','Ver a página oficial'],
 contato:['Contato','Fale com a equipe do Futebol.Feira pela página oficial de contato.','contato','Abrir contato'],
 faq:['FAQ','As dúvidas frequentes sobre o portal estão na página oficial.','faq','Abrir o FAQ'],
 termos:['Termos de Uso e Privacidade','O site usa cookies para melhorar a experiência de navegação. Ao continuar, você concorda com os Termos de Uso e Privacidade.','termos-de-uso-e-privacidade','Ler os termos completos'],
 farmacias:['Farmácias de Plantão','Confira as farmácias que estarão de plantão.','farmacias','Ver farmácias de plantão']
};
var EXTS=['gif','png','jpg','webp','jpeg'];
function spImg(img,p){
 var c=EXTS.map(function(e){return 'assets/img/parceiros/'+p.s+'.'+e});
 if(p.i)c.push(ORIG+'uploads/images/'+p.i);
 img.referrerPolicy='no-referrer';
 (function t(i){if(i>=c.length){img.hidden=true;return}img.onerror=function(){t(i+1)};img.src=c[i]})(0);
}
function spCard(p,big){return '<a class="spc'+(big?' big':'')+'" href="#parceiro-'+p.s+'"><img alt="'+esc(p.n)+'" data-s="'+p.s+'"><span>'+esc(p.n)+'</span></a>'}
function spLoad(root){root.querySelectorAll('img[data-s]').forEach(function(i){spImg(i,PSL[i.dataset.s])})}
function renderSp(el){el.insertAdjacentHTML('beforeend','<span>Patrocinadores</span>'+SP.map(function(p){return spCard(p)}).join(''));spLoad(el)}
function rows(keys){return keys.map(function(k){return '<a class="row" href="#noticia-'+k+'"><span class="k">'+esc(A[k][0])+'</span><b>'+esc(A[k][1])+'</b></a>'}).join('')}
function list(keys){return '<div class="list" style="grid-template-columns:1fr">'+rows(keys)+'</div>'}
function chips(){return '<div class="chips" style="margin-bottom:28px">'+CATS.map(function(c){return '<a href="#categoria-'+c[0]+'">'+c[1]+'</a>'}).join('')+'</div>'}
function wrap(t,body,sub){return '<section style="padding-top:32px"><a class="back" href="#inicio">← Início</a><h1 class="pt">'+esc(t)+'</h1>'+(sub?'<p class="hint" style="margin-bottom:24px">'+esc(sub)+'</p>':'')+body+'</section>'}
function ext(p,l){return '<p style="margin-top:28px"><a class="btn" href="'+ORIG+p+'" target="_blank" rel="noopener">'+l+'</a></p>'}
function page(h){
 var all=Object.keys(A),m;
 if(h==='noticias')return wrap('Todas as notícias',chips()+list(all));
 if(h==='futebol')return wrap('Futebol',chips()+list(all.filter(function(k){var c=CM[A[k][0]];return c==='futebol-baiano'||c==='intermunicipal'})));
 if(h==='colunas')return wrap('Colunas','<div style="border-top:1px solid var(--line)"><a class="row" style="grid-template-columns:1fr" href="'+ORIG+'coluna/a-proxima-copa-do-mundo-sera-a-copa-da-renovacao" target="_blank" rel="noopener"><b>A próxima Copa do Mundo será a Copa da renovação</b></a><a class="row" style="grid-template-columns:1fr" href="'+ORIG+'coluna/confira-quais-sao-os-sites-de-apostas-mais-acessados-pelos-brasileiros" target="_blank" rel="noopener"><b>Confira quais são os sites de apostas mais acessados pelos brasileiros</b></a></div>');
 if(h==='parceiros')return wrap('Patrocinadores','<div class="sps">'+SP.map(function(p){return spCard(p)}).join('')+'</div>');
 if(INFO[h])return wrap(INFO[h][0],ext(INFO[h][2],INFO[h][3]),INFO[h][1]);
 if(h.indexOf('categoria-')===0){
  var sl=h.slice(10),c=CATS.filter(function(x){return x[0]===sl})[0];if(!c)return null;
  var ks=all.filter(function(k){return CM[A[k][0]]===sl});
  return wrap(c[1],chips()+(ks.length?list(ks):'<p class="none">Ainda não há notícias desta editoria aqui.</p>')+ext('noticias/'+sl,'Ver no site oficial'));
 }
 if(h.indexOf('parceiro-')===0){
  var p=PSL[h.slice(9)];if(!p)return null;
  return wrap(p.n,'<div class="sps">'+spCard(p,true)+'</div>'+ext('parceiro/'+p.s,'Página do parceiro'));
 }
 return null;
}
/* rotas */
var cur='home';
function route(){
 var h=(location.hash||'#inicio').slice(1),home=$('v-home'),v=$('v-view'),s=session(),out=null,t='Futebol.Feira';
 if(h==='entrar'&&s)h='conta';
 if(h==='conta'&&!s)h='entrar';
 if(h.indexOf('noticia-')===0){out=article(h.slice(8));if(out)t=A[h.slice(8)][1]+' — Futebol.Feira'}
 else if(h==='entrar'){out=login();t='Entrar — Futebol.Feira'}
 else if(h==='cadastrar'){out=signup();t='Criar conta — Futebol.Feira'}
 else if(h==='conta'){out=account(s);t='Minha conta — Futebol.Feira'}
 else if(h==='noticias'||h==='futebol'||h==='colunas'||h==='parceiros'||INFO[h]||h.indexOf('categoria-')===0||h.indexOf('parceiro-')===0){out=page(h)}
 if(out===null){home.hidden=false;v.hidden=true;v.innerHTML='';cur='home';document.title='Futebol.Feira — Tudo sobre o futebol feirense, baiano e nacional'}
 else{
  home.hidden=true;v.hidden=false;v.innerHTML=out;cur='view';document.title=t;enhance(v);spLoad(v);var x1=v.querySelector('h1');if(x1&&h.indexOf('noticia-')!==0&&h!=='entrar'&&h!=='cadastrar'&&h!=='conta')document.title=x1.textContent+' — Futebol.Feira';if(h.indexOf('noticia-')===0)artCover(h.slice(8));
  if(h==='entrar')bindForm('login');if(h==='cadastrar')bindForm('signup');
  if(h==='conta')$('out').addEventListener('click',function(){del('ff_session');header();location.hash='#inicio'});
 }
 document.body.classList.toggle('noq',cur!=='home');
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
$('q').addEventListener('input',function(){if(cur!=='home')location.hash='#inicio'});
enhance($('v-home'));renderSp($('sp'));header();route();
})();
