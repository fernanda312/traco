/* TRAÇO — dados partilhados site + admin (prévia local) */
const TRACO_KEY='traco_v9';
const TRACO_DEFAULT={
 brand:'TRAÇO', tagline:'Tatuagem premium', logo:'', adminPass:'admin123',
 heroKicker:'', heroWord:'Arte na pele.',
 heroSub:'', heroCta:'Marcar sessão', heroCtaLink:'#marcar', city:'',
 categories:[{id:'preta',name:'Tinta preta'},{id:'cor',name:'Cor'},{id:'desenho',name:'Desenho'}],
 heroVideo:'asset:33', heroPoster:'asset:0',
 heroImages:['asset:0'],
 marquee:'TINTA PRETA · FINE LINE · REALISMO · ORNAMENTAL · FLORAL · GEOMÉTRICO · ',
 stripVideo1:'asset:31', stripVideo1Poster:'asset:1',
 stripVideo2:'asset:32', stripVideo2Poster:'asset:2',
 stripImages:['asset:3','asset:4','asset:5','asset:6','asset:7'],
 stylesTitle:'Estilos', stylesSub:'Toca num cartão para ver de perto.',
 artistsTitle:'Artistas', artistsSub:'Quatro mãos. Quatro assinaturas.',
 galleryTitle:'Pele', gallerySub:'Trabalhos recentes em tinta preta.',
 spaceTitle:'O espaço', spaceText:'Privado. Limpo. Calmo.',
 spaceImage:'asset:26', detailImage:'asset:8', menuImage:'asset:27', bookingImage:'asset:28',
 video2:'', video2Poster:'asset:29',
 video3:'asset:34', video3Poster:'asset:30',
 pressQuote:'“A linha mais fina, a mão mais segura. Tatuagem como arte — não como moda.”',
 pressSource:'— Revista de cultura, edição de arte corporal',
 hours:'Ter–Dom · 10h–20h', closed:'Segunda · fechado',
 address:'Bairro Central · morada por confirmar',
 whatsapp:'258840000000', phoneDisplay:'84 000 0000', email:'ola@traco.exemplo', instagram:'@traco.studio',
 depositPercent:30, bookingFee:500,
 pricesNote:'Preço final depois da conversa e do desenho. O sinal abate no valor da sessão.',
 bookingTitle:'Marcar', bookingSub:'Conta a ideia. Respondemos no WhatsApp.',
 chatTitle:'Falar connosco', chatSub:'Pergunta rápida? Escreve aqui.',
 footerText:'Arte na pele, para sempre.',
 styles:[
  {name:'Fine line',cat:'preta',desc:'Linha fina, delicada, precisa. Desenho à medida.',price:2500,img:'asset:8'},
  {name:'Cor viva',cat:'cor',desc:'Cor saturada que respira na pele. Flor, retrato, símbolo.',price:4500,img:'asset:9'},
  {name:'Realismo',cat:'preta',desc:'Profundidade, luz e retrato em preto e cinzento. Peça de assinatura.',price:6500,img:'asset:10'},
  {name:'Ornamental',cat:'desenho',desc:'Ornamento desenhado para o movimento do corpo.',price:4500,img:'asset:11'},
  {name:'Floral',cat:'preta',desc:'Rosas e peónias em tinta preta, com volume e sombra.',price:4000,img:'asset:12'},
  {name:'Geométrico',cat:'desenho',desc:'Padrão, simetria e precisão na pele.',price:4000,img:'asset:13'}
 ],
 artists:[
  {name:'Kiala',role:'Fine line · ornamental',bio:'Linha fina e ornamento, desenhados à mão para o teu corpo.',img:'asset:14'},
  {name:'Délcio',role:'Geométrico · peças grandes',bio:'Geometria e composição forte em tinta preta, sem perder detalhe.',img:'asset:15'},
  {name:'Luana',role:'Realismo preto e cinzento',bio:'Retratos e floral com luz, sombra e presença.',img:'asset:16'},
  {name:'Mário',role:'Cover-up · floral',bio:'Transforma peças antigas em histórias novas.',img:'asset:17'}
 ],
 gallery:['asset:18','asset:19','asset:20','asset:21','asset:22','asset:23','asset:24','asset:25'],
 bookings:[], clients:[], chat:[]
};
function tracoMerge(base,over){if(Array.isArray(over))return over;if(over&&typeof over==='object'){const o=Object.assign({},base);for(const k in over)o[k]=tracoMerge(base?base[k]:undefined,over[k]);return o}return over===undefined?base:over}
function tracoDiff(val,def){if(JSON.stringify(val)===JSON.stringify(def))return undefined;
 if(val&&def&&typeof val==='object'&&typeof def==='object'&&!Array.isArray(val)){const o={};for(const k in val){const d=tracoDiff(val[k],def[k]);if(d!==undefined)o[k]=d}return o}
 return val}
function tracoLoad(){
 try{const raw=localStorage.getItem(TRACO_KEY); if(raw){return tracoMerge(JSON.parse(JSON.stringify(TRACO_DEFAULT)),JSON.parse(raw));}}catch(e){}
 return JSON.parse(JSON.stringify(TRACO_DEFAULT));
}
/* Guarda só o que mudou face ao padrão: as fotos/vídeos de origem (data URI
   na prévia) não entram no localStorage — sem isto a quota estourava e
   marcações/chat/edições do admin não persistiam. */
function tracoSave(d){try{localStorage.setItem(TRACO_KEY,JSON.stringify(tracoDiff(d,TRACO_DEFAULT)||{}));return true;}catch(e){alert('Espaço cheio no aparelho. Usa fotos/vídeos mais leves.');return false;}}
function mt(v){return String(Math.round(Number(v||0))).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' MT';}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
