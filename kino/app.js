'use strict'
const $=s=>document.querySelector(s),tg=window.Telegram?.WebApp
const live=!!tg&&tg.platform!=='unknown'&&new URLSearchParams(location.search).get('launch')==='chat'
if(live){tg.ready();tg.expand();if(tg.isVersionAtLeast('6.1'))tg.setHeaderColor('#091c30')}
if(live&&tg.isVersionAtLeast('8.0')&&tg.requestFullscreen){
 const adjust=()=>document.documentElement.style.setProperty('--safe',((tg.safeAreaInset?.top||0)+Math.max(tg.isFullscreen?46:0,tg.contentSafeAreaInset?.top||0))+'px')
 for(const e of ['fullscreenChanged','safeAreaChanged','contentSafeAreaChanged'])tg.onEvent(e,adjust)
 try{tg.requestFullscreen();adjust()}catch{}
}
const iconData={
 home:'M3 10 12 3l9 7v11h-6v-8H9v8H3Z',feed:'M3 3h7v10H3zM14 3h7v6h-7zM3 17h7v4H3zM14 13h7v8h-7z',
 create:'M12 3v18M3 12h18',tools:'M4 20 17 7l-2-2L2 18zM7 2v5M4.5 4.5h5M19 13v7M15.5 16.5h7M19 2l2 2',
 jobs:'M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 12v4',history:'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l4 2',
 user:'M7 7a5 5 0 1 0 10 0 5 5 0 1 0-10 0M3 22v-2a9 6 0 0 1 18 0v2',bell:'M4 17h16l-2-4V9A6 6 0 0 0 6 9v4zM10 20q2 3 4 0M12 2V1',
 money:'M3 6h18v14H3zM3 6l14-4v4M21 11h-6v4h6',gift:'M3 8h18v5H3zM5 13v8h14v-8M12 8v13M12 8C1 7 8-4 12 8c11-1 4-12 0 0',
 pair:'M6 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8M1 21q0-6 6-6t6 6M16 4q6 4 0 8M16 15q6 0 6 6',
 stars:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM20 2v4M18 4h4',
 chat:'M3 4h18v13H9l-6 4ZM7 9h10M7 13h6',photo:'M2 6h5l2-3h6l2 3h5v14H2zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
 video:'M2 5h14v14H2zM16 10l6-4v12l-6-4z',audio:'M9 17V5l12-2v12M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',
 next:'M9 5l7 7-7 7',close:'M5 5l14 14M19 5 5 19',more:'M3 5h18M3 12h18M3 19h18',back:'M15 5l-7 7 7 7',heart:'M12 21 3 12C-2 4 7 0 12 6c5-6 14-2 9 6Z'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+iconData[k]+'"/></svg>'
const pages={home:'Главная',feed:'Лента',create:'Создать',tools:'Инструменты',jobs:'Биржа заказов',history:'История',user:'Профиль',bell:'Уведомления',money:'Пополнение',gift:'Награды',pair:'Партнёрка',stars:'Астрология',chat:'Chat GPT'}
const modes={photo:'Фото',video:'Видео',audio:'Аудио',chat:'Чат'}
const cards=[
 ['profile','Выход из аватара','Сначала пришли скриншот профиля без личных данных, затем портрет. Астра нарисует три кадра для монтажа.'],
 ['train','Ночной экспресс','Два портрета, заснеженный перрон и встреча у вагона.'],
 ['coast','У моря','Один снимок станет основой вечерней прогулки у моря.'],
 ['ticket','Ретроафиша','Портрет на берегу моря в стиле киноафиш прошлого века.'],
 ['snow','Снежный шар','Миниатюрная зимняя сцена внутри стеклянного шара.'],
 ['couple','Портрет вдвоем','Два снимка превращаются в общий портрет у окна.'],
 ['space','Среди звезд','Один портрет в шлеме космонавта.'],
 ['toy','Игрушка на елке','Елочное украшение с героем твоей фотографии.'],
 ['poster','Фото из 90-х','Живой портрет со вспышкой на пленку.'],
 ['cats','Коты в кино','Короткий фильм из трех иллюстраций. Фотографии не нужны.'],
 ['birthday','День рождения','Именинный портрет при свете свечей.'],
 ['wedding','Свадебный портрет','Черно-белый портрет с тонким кружевом и мягким боковым светом.']]
cards.push(...[["velvet", "У зеркала", "Портрет взрослой женщины в длинном закрытом бархатном платье у зеркала с театральными лампами."], ["garden", "Скоро мама", "Солнечный портрет будущей мамы в светлом длинном платье в цветущем саду."], ["silk", "Синий шелк", "Крупный портрет женщины в темно-синем шелковом платке у окна."], ["rain", "После дождя", "Семейный кадр в парке, герой в ярком желтом дождевике и резиновых сапогах прыгает через лужу."], ["brand", "Съемка для бренда", "Рекламная предметная фотография товара на черном подиуме в золотом луче. Сохрани форму и этикетку."], ["school", "День знаний", "Открытка к первому сентября с букетом гладиолусов на школьной парте, утренний свет из окна, без текста."], ["autumn", "Хэллоуин", "Уютный октябрьский вечер в лесу с фонариками из тыкв на золотой листве."], ["bellcard", "Последний звонок", "Праздничная открытка со школьным колокольчиком и красным бантом, на заднем плане выпускные шапочки, без текста."], ["flag", "День России", "Тематическая открытка с российским триколором на фоне храма Василия Блаженного в ясное летнее утро."]])
const categories={'Тренды':cards.map((_,i)=>i),'Видео':[0,1,2,9],'Новый Год':[4,7,1],'Зимние':[1,4,7],'Знаки зодиака':[6],'Девушки':[0,2,3,6,11],'День рождения':[10],'Открытки':[4,7,10],'Свадебные':[11,5],'Инструменты':[],'Будуар':[12],'Мужчины':[8,1],'Портреты':[3,8,2,6],'Семья':[5,1,15],'Скоро мама':[13],'Покрытые':[14],'Дети':[15],'Пара':[1,5,9],'Летняя фотосессия':[2,3],'Для брендов':[16],'Питомцы':[9,7],'День знаний':[17],'Хэллоуин':[18],'Последний звонок':[19],'День России':[20]}
const labels=['Создать фото','Создать видео','Создать аудио','Инструменты']
const subs=['Портреты и рисунки','Монтаж на Mac','Музыка и тексты','Обработка и промпты']
const group=(name,sub='')=>'<div class="group"><h2>'+name+'</h2><small>'+sub+'</small></div>'
const logo='<button class="logo" data-go="home"><img src="cats.webp" alt=""><b>Кино <span>на двоих</span></b></button>'
const btn=(a,t,c='cta')=>'<button class="'+c+'" data-go="'+a+'">'+t+'</button>'
const link=(a,i,t,s)=>btn(a,icon(i)+'<div><strong>'+t+'</strong><small>'+s+'</small></div>'+icon('next'),'link')
let current='home',category='Тренды',mode='photo',historyTab='ai'
const nav=(side=false)=>Object.keys(pages).map((k,i)=>!side&&!['home','feed','create','history','user'].includes(k)?'':(side&&i===8?'<small>Разделы</small>':'')+btn(k,icon(k)+pages[k],side?'side '+(current===k?'active':''):(current===k?'current':''))).join('')
function close(){if($('#sheet').open)$('#sheet').close()}
function modal(body){
 close();$('#sheet').innerHTML=btn('close',icon('close')+'<span hidden>Закрыть</span>','circle')+body
 $('#sheet .circle').setAttribute('aria-label','Закрыть');$('#sheet').showModal()
}
const tile=(i,big=false)=>'<button class="tile" data-go="card'+i+'" aria-label="'+cards[i][1]+'"><span class="frame'+(i>=12?' seasons':'')+'" style="--xy:'+(i<12?i%4*100/3:i%3*50)+'% '+(i<12?Math.floor(i/4)*50:Math.floor((i-12)/3)*50)+'%"></span>'+(big?'':'<i>'+icon([0,1,2,9].includes(i)?'video':'photo')+'</i><b>'+cards[i][1]+'</b>')+'</button>'
const panel=(title,body)=>'<div class="panel"><h2>'+title+'</h2><p>'+body+'</p></div>'
function grid(){
 let ids=categories[category]
 return '<div class="horiz">'+Object.keys(categories).map((k,i)=>btn('cat'+i,k,'chip '+(category===k?'active':''))).join('')+'</div>'+group(category,'Шаблонов '+ids.length)+'<div class="grid">'+ids.map(i=>tile(i)).join('')+'</div>'
}
function home(){
 return '<section class="heroes"><button class="hero first" aria-label="Открыть студию" data-go="create"></button><button class="hero second" data-go="photo"><b>Портрет как в кино</b><span>Создать фото</span></button><button class="hero third" data-go="video"><b>Вечер у моря</b><span>Собрать фильм</span></button></section><div class="actions">'+['photo','video','audio','tools'].map((k,i)=>btn(k,icon(k)+'<div><strong>'+labels[i]+'</strong><small>'+subs[i]+'</small></div>','action')).join('')+'</div><section id="catalog">'+grid()+'</section>'
}
function editor(){
 const audio=mode==='audio',video=mode==='video',photo=mode==='photo'
 const desc={photo:'Напиши, что должно быть на изображении.',video:'Опиши сюжет трех кадров для фильма.',audio:'Опиши историю будущей песни и настроение.',chat:'О чем хочешь спросить Астру?'}[mode]
 const options=photo?'<div class="choose"><label>Соотношение сторон<select id="ratio"><option>3:4</option><option>9:16</option><option>1:1</option><option>16:9</option></select></label><label>Стиль<select id="style"><option>Кино</option><option>Реализм</option><option>Иллюстрация</option><option>На выбор Астры</option></select></label></div>':video?'<div class="metrics"><b>9:16</b><b>720p</b><b>13 секунд</b></div><label><input id="sound" type="checkbox" checked> Музыка поверх ролика</label>':''
 return '<div class="content"><section class="tabs">'+Object.keys(modes).map(k=>btn(k,icon(k)+modes[k],mode===k?'active':'')).join('')+'</section><div class="panel"><div class="metrics"><h2>'+(mode==='chat'?'Чат с Астрой':'Создать '+modes[mode].toLowerCase())+'</h2></div><p>Активная модель</p><div class="model">GPT-6.3 Astra'+(video?' + монтаж на Mac':'')+'</div>'+(photo||video?btn(photo?'send.edit':'send.montage',icon('create')+'<b>'+(photo?'Загрузить фото':'Добавить кадры')+'</b>','upload')+'<p>Снимки присылай в чат после выбора режима. До трех фото.</p>':'')+options+(audio?btn('send.listen','Послушать Лунный вальс','cta secondary')+'<p>Астра напишет текст и предложит аранжировку. Запись вокала не подключена.</p>':'')+(video?'<p>По описанию Астра рисует три сцены. Mac собирает из них короткий фильм.</p>':'')+'<label>'+(mode==='chat'?'Сообщение':'Промпт')+'<textarea id="idea" maxlength="850" rows="4" placeholder="'+desc+'"></textarea></label><p>Запрос получит OpenAI через наш Mac.</p>'+btn('submit',mode==='chat'?'Отправить':audio?'Написать песню':'Сгенерировать')+'<div role="status" class="alert" id="warn"></div></div></div>'
}
function draw(){
 close()
 $('#rail').innerHTML=logo+btn('money','Личная студия','tag')+'<small>Основное</small>'+nav(true)
 $('#bottom').innerHTML=nav()
 $('#head').innerHTML=(current==='home'?logo:btn('home',icon('back'),'circle')+'<h1>'+pages[current]+'</h1>')+'<div class="bar">'+btn('bell',icon('bell'),'circle')+btn('user','Астра · max','tag')+btn('more',icon('more'),'circle mobile')+'</div>'
 let html=''
 switch(current){
  case 'home':html=home();break
  case 'feed':html=group('Сейчас повторяют','Подборка студии')+'<div class="grid feed">'+[1,0,2,6,11,3,9,5,4,7,8,10].map(i=>tile(i)).join('')+'</div>';break
  case 'create':html=editor();break
  case 'tools':html=group('До и после съемки')+'<div class="tools">'+[['character','user','AI-инфлюенсер','Придумать своего персонажа'],['prompt','photo','Промпт по фото','Получить описание кадра'],['prepare','tools','Подготовка референса','Упростить фон и выстроить композицию'],['extend','video','Расширение кадра','Дорисовать края фотографии'],['montage','video','Монтаж видео','Собрать фильм из своих снимков'],['similar','stars','Повторить кадр','Взять за основу свет и позу']].map(([a,i,t,s])=>link('send.'+a,i,t,s)).join('')+'</div>';break
  case 'history':html='<div class="content">'+group('История генераций')+'<div class="tabs">'+btn('histai','Нейросети',historyTab==='ai'?'active':'')+btn('histastro','Астрология',historyTab==='astro'?'active':'')+'</div>'+panel('Только в твоем чате','Бот помнит последние восемь работ в течение сеанса. Результаты остаются в переписке Telegram.')+btn(historyTab==='ai'?'send.history':'send.astrohistory','Открыть историю в чате')+'</div>';break
  case 'user':html='<div class="profile"><img src="cats.webp" alt=""><div><h2>Кино на двоих</h2><small>Личный доступ · GPT-6.3 Astra</small></div></div><div class="tools">'+link('history','history','История','Последние работы в чате')+link('bell','bell','Уведомления','Как приходят результаты')+link('send.help','chat','Как устроено','Память и обработка фото')+link('more','more','Все разделы','Основное и дополнительные функции')+'</div>';break
  case 'stars':html='<div class="tools">'+link('send.stars','stars','Гороскоп','Прогноз по знаку на сегодня')+link('send.compat','pair','Совместимость','Укажи два знака')+link('send.starchat','chat','Вопрос звездам','Развлекательный ответ Астры')+'</div>';break
  case 'bell':html=panel('Уведомления','Готовые снимки, сообщения Астры и фильмы приходят в личный чат. Включить или отключить звук можно в настройках чата Telegram.')+btn('send.history','Мои работы');break
  default:html=panel(pages[current],{money:'Пополнять баланс здесь не нужно. Действуют лимиты подключенного аккаунта Астры.',gift:'В личной студии нет бонусных токенов.',pair:'Студия закрыта для новых участников. Приглашения и выплаты отключены.',jobs:'Публичные заказы отключены. Для личного проекта выбери сюжет или напиши свою идею.'}[current])+btn('create','В студию')
 }
 $('#view').innerHTML=html
 document.querySelectorAll('button.circle').forEach(b=>b.setAttribute('aria-label',pages[b.dataset.go]||'Все разделы'))
 if(live&&tg.isVersionAtLeast('6.1'))current==='home'?tg.BackButton.hide():tg.BackButton.show()
 window.scrollTo(0,0)
}
function send(action,text='',music=true){
 if(!live){modal('<h2>Открыть в Telegram</h2><p>Задания принимает только бот. Нажми /start и выбери кнопку открытия студии внизу чата.</p><a class="cta" href="https://t.me/KinoNaDvoih007Bot">Кино на двоих</a>');return}
 tg.sendData(JSON.stringify({v:1,action,text,music}))
}
function go(k){
 if(k==='close')return close()
 if(k==='more')return modal('<h2>Основное</h2>'+nav(true))
 if(k.startsWith('send.'))return send(k.slice(5))
 if(k.startsWith('card')){
  const i=Number(k.slice(4)),[a,t,d]=cards[i]
  return modal(tile(i,true)+'<h2>'+t+'</h2><p>'+d+'</p>'+btn('send.'+a,'Повторить в Telegram'))
 }
 if(k.startsWith('cat')){
  const c=Object.keys(categories)[Number(k.slice(3))]
  if(c==='Инструменты')return go('tools')
  if(c==='Знаки зодиака')return go('stars')
  const x=$('.horiz').scrollLeft;category=c;$('#catalog').innerHTML=grid();$('.horiz').scrollLeft=x;return
 }
 if(k==='submit'){
  const t=$('#idea').value.trim()
  if(!t){$('#warn').textContent='Сначала напиши свою идею.';$('#idea').focus();return}
  return send({photo:'picture',video:'film',chat:'chat',audio:'lyrics'}[mode],t+(mode==='photo'?'\nФормат '+$('#ratio').value+'. Стиль: '+$('#style').value+'.':''),$('#sound')?.checked??true)
 }
 if(k==='histai'||k==='histastro'){historyTab=k.slice(4);k='history'}
 if(Object.hasOwn(modes,k)){mode=k;k='create'}
 current=k;draw()
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go);else if(e.target===$('#sheet'))close()})
if(live&&tg.isVersionAtLeast('6.1'))tg.BackButton.onClick(()=>$('#sheet').open?close():go('home'))
draw()
