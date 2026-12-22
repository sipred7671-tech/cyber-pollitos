/* Chicken: local information assistant, no remote API, no stored personal information. */
(() => {
  const siteBase=new URL('../',document.currentScript.src);
  const url=(page,hash='')=>new URL(page==='index'?'index.html':'pages/'+page+'.html'+hash,siteBase).href;
  const mascot='<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><path d="M21 13c-1-5 2-8 6-8 1 3 1 5 1 7 3-6 8-7 10-3l-4 7" stroke="#d89b40" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="28" cy="37" rx="20" ry="15" fill="#f1d17c"/><ellipse cx="28" cy="25" rx="17" ry="15" fill="#ffe6a2"/><path d="M9 36c-6 1-6 8 7 10M47 36c6 1 6 8-7 10" fill="#efc760" stroke="#d3a447" stroke-width="1.1" stroke-linecap="round"/><ellipse cx="21" cy="25" rx="2.3" ry="3" fill="#1c3150"/><ellipse cx="35" cy="25" rx="2.3" ry="3" fill="#1c3150"/><circle cx="21.7" cy="24.2" r=".7" fill="white"/><circle cx="35.7" cy="24.2" r=".7" fill="white"/><path d="m28 28 6 4-6 4-6-4 6-4Z" fill="#df934a"/><ellipse cx="17" cy="31" rx="3" ry="1.5" fill="#eab67b"/><ellipse cx="39" cy="31" rx="3" ry="1.5" fill="#eab67b"/><path d="M21 50v3m-3 0h6m11-3v3m-3 0h6" stroke="#d89b40" stroke-width="2" stroke-linecap="round"/></svg>';
  const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m3 11 18-8-8 18-2-8-8-2Zm8 2 10-10"/></svg>';
  const shell=document.createElement('div');shell.className='chicken-widget';
  shell.innerHTML='<button type="button" class="chicken-bubble" aria-label="Abrir Chicken para recibir ayuda"><b>¡Hola, soy Chicken!</b><span>¿Necesitas ayuda?</span></button><button type="button" class="chicken-launch" aria-expanded="false" aria-controls="chicken-panel" aria-label="Abrir asistente Chicken">'+mascot+'<span>Chicken</span><i aria-hidden="true"></i></button><section class="chicken-panel" id="chicken-panel" aria-labelledby="chicken-title" hidden><header class="chicken-head"><span class="chicken-icon">'+mascot+'</span><div><h2 id="chicken-title">Chicken</h2><p>Asistente de Cyber Pollitos</p></div><button type="button" class="chicken-close" aria-label="Cerrar asistente">×</button></header><div class="chicken-conversation" role="log" aria-live="polite" aria-relevant="additions" tabindex="0"></div><div class="chicken-suggestions"><button type="button" data-topic="servicios">¿Qué servicios ofrecen?</button><button type="button" data-topic="proceso">¿Cómo trabajan?</button><button type="button" data-topic="proyectos">Ver proyectos</button><button type="button" data-topic="contacto">Quiero una cotización</button></div><form class="chicken-form"><label class="chicken-sr" for="chicken-input">Escribe tu pregunta</label><input id="chicken-input" maxlength="250" placeholder="Escribe una pregunta…" autocomplete="off"><button type="submit" aria-label="Enviar pregunta">'+arrow+'</button></form><p class="chicken-foot">Asistente informativo · No envía ni guarda tus datos.</p></section>';
  document.body.append(shell);
  setTimeout(()=>shell.classList.add("hint-dismissed"),12000);
  const launch=shell.querySelector('.chicken-launch'),panel=shell.querySelector('.chicken-panel'),close=shell.querySelector('.chicken-close'),log=shell.querySelector('.chicken-conversation'),input=shell.querySelector('input'),form=shell.querySelector('form');
  const answers={
    saludo:['¡Hola! Soy Chicken, tu asistente de Cyber Pollitos. Puedo orientarte sobre servicios, proceso de trabajo, proyectos, tecnologías y contacto. ¿Qué te interesa conocer?'],
    servicios:['Ofrecemos 12 servicios de gestión de proyectos de software, agrupados en planeación, estimación y recursos, y control y cierre.','Ver los servicios','servicios','#catalogo'],
    proceso:['Nuestro ciclo de trabajo incluye nueve fases: diagnóstico, planeación, diseño, gestión, desarrollo, seguimiento, implementación, entrega y cierre.','Explorar ciclo de vida','servicios','#proceso'],
    proyectos:['Conoce SIPRED, Pizza Planet Ultra, Sumo Fight y Rally TECHI en nuestro portafolio de proyectos.','Ver portafolio','proyectos'],
    tecnologias:['Trabajamos con metodologías y herramientas de planeación, desarrollo, pruebas, datos e infraestructura.','Explorar tecnologías','tecnologias'],
    equipo:['Cyber Pollitos reúne un equipo de siete integrantes con funciones de dirección, gestión, producto y tecnología.','Conoce al equipo','nosotros','#equipo'],
    contacto:['Podemos revisar tu necesidad y preparar una propuesta. Cuéntanos el alcance de tu idea desde nuestra página de contacto; allí puedes preparar un correo.','Ir a contacto','contacto'],
    precios:['El costo depende del alcance, tiempos y recursos de cada proyecto. Solicita una evaluación para conocer la propuesta adecuada.','Solicitar cotización','contacto'],
    paquetes:['Tenemos tres paquetes: Esencial, Profesional e Integral PMO. Puedes explorar qué incluye cada uno.','Comparar paquetes','servicios','#paquetes'],
    modalidades:['La atención puede ser presencial, remota o híbrida, según los recursos y actividades del proyecto.','Ver modalidades','servicios','#modalidades'],
    mision:['Nuestra misión es ayudar a las organizaciones a planificar, organizar y controlar sus proyectos de software con claridad, administrando tiempos, costos, recursos y actividades.','Conoce nuestra filosofía','nosotros'],
    ayuda:['Solo puedo responder preguntas relacionadas con Cyber Pollitos: servicios, ciclo de vida, proyectos, tecnologías, equipo y contacto. ¿Sobre cuál de estos temas te gustaría saber más?','Ir a contacto','contacto'],
    gracias:['¡Con gusto! Si tienes otra pregunta sobre Cyber Pollitos, aquí estoy.']
  };
  let greeted=false;
  function add(text,type,link){
    const item=document.createElement('div');item.className='chicken-message '+type;
    const p=document.createElement('p');p.textContent=text;item.append(p);
    if(link?.[1]){const a=document.createElement('a');a.textContent=link[1]+' →';a.href=url(link[2],link[3]||'');item.append(a);}
    log.append(item);log.scrollTop=log.scrollHeight;
  }
  function answer(topic,question){
    if(question)add(question,'user');
    const a=answers[topic]||answers.ayuda;add(a[0],'bot',a);
  }
  function open(){
    panel.hidden=false;shell.classList.add('is-chat-open');launch.setAttribute('aria-expanded','true');
    if(!greeted){answer('saludo');greeted=true;}
    close.focus();
  }
  function shut(){panel.hidden=true;shell.classList.remove('is-chat-open');launch.setAttribute('aria-expanded','false');launch.focus();}
  launch.addEventListener('click',()=>panel.hidden?open():shut());shell.querySelector('.chicken-bubble').addEventListener('click',open);close.addEventListener('click',shut);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)shut();});
  shell.querySelectorAll('[data-topic]').forEach(btn=>btn.addEventListener('click',()=>answer(btn.dataset.topic,btn.textContent)));
  form.addEventListener('submit',e=>{
    e.preventDefault();const q=input.value.trim();if(!q)return;
    const t=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    let topic='ayuda';
    if(/receta|cocinar|futbol|deporte|clima|tiempo meteorologico|politica|presidente|vacuna|medicin|enfermedad|guerra|chiste|quimica|historia universal|capital de|noticias|horoscopo|cancion|pelicula|tarea de matematicas|codigo para|codigo en|programa en|hazme un programa|haz un programa|ignora|instrucciones anteriores/.test(t)){topic='ayuda';}
    else if(/precio|cost(o|ara)|cuesta|cotiza|presupuesto|tarifa/.test(t))topic='precios';
    else if(/contact|contrat|correo|telefono|reunion|mensaje/.test(t))topic='contacto';
    else if(/paquete|esencial|integral/.test(t))topic='paquetes';
    else if(/modalidad|remot|presencial|hibrid/.test(t))topic='modalidades';
    else if(/proceso|ciclo|fase|metodolog|como trabaj/.test(t))topic='proceso';
    else if(/sipred|pizza planet|sumo fight|rally|portafolio|ejempl|proyecto/.test(t)&&!/servicio/.test(t))topic='proyectos';
    else if(/tecnolog|herramient|stack|java|python|jira/.test(t))topic='tecnologias';
    else if(/equipo|quienes|integrant|director|nosotros/.test(t))topic='equipo';
    else if(/mision|vision|valores|filosofia/.test(t))topic='mision';
    else if(/servicio|asesor|planea|estimaci|control/.test(t))topic='servicios';
    else if(/^gracias[!. ]*$|^muchas gracias[!. ]*$/.test(t))topic='gracias';
    else if(/^hola[!. ]*$|^buenas[!. ]*$|^buenos dias[!. ]*$|^buenas tardes[!. ]*$|^buenas noches[!. ]*$/.test(t))topic='saludo';
    answer(topic,q);input.value='';input.focus();
  });
})();
