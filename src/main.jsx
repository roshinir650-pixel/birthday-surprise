import React, {useEffect, useRef, useState} from 'react';
import birthdayData from './birthday-data.json';
import {createRoot} from 'react-dom/client';
import {AnimatePresence, motion} from 'framer-motion';
import {Settings, X, ChevronLeft, ChevronRight, Heart, Upload, Trash2, Plus, Music, Eye, RotateCcw, GripVertical} from 'lucide-react';
import './style.css';

const starter = {
  name:'Your Favourite Person', opening:'I have made something for you', openingQuestion:'Do you wanna see it?', birthdayTitle:'HAPPY Birthday', birthdayWish:'To the most special person in my life. I hope your day is filled with all the happiness you bring into mine. I love you!',
  makeWish:'MAKE A WISH', memoriesTitle:'MEMORIES', letterHeading:'Dear bestie,', letters:[
    'Happy Birthday, bestie! ♥\nI hope this little surprise makes you smile. You deserve all the happiness in the world, today and every day. Thank you for being my favourite person and making ordinary moments feel special.\n\nI wish I could wrap all my love into a little gift and give it to you. Until then, here is a tiny scrapbook of us. ♥',
    'I am so grateful to have you in my life. Thank you for every laugh, every silly conversation, every little thing you do and every memory we keep making.\n\nMay this new year bring you closer to every dream you have. I will always be cheering for you. ♥',
    'Wishing you happiness, success, peace, good health, and countless reasons to smile. Keep being your wonderful self.\n\nHave the happiest birthday, my love!\nLove you! ♥'
  ], finalWish:'May all the good things you’ve been waiting for finally find you ♥', yesText:'YES ❤️', noText:'NO 😈', tryAgain:'TRY AGAIN', giftsTitle:'Each gift has something for you...', giftInstruction:'CLICK ON THE GIFT', giftMessages:['A little reminder that you are loved more than you know. ♥','My favourite place will always be next to you.','Here is to many more birthdays and memories together!'], accent:'#b72d2c', paper:'#fff9ed', music:'', photos:[],
...birthdayData
};
const KEY='birthday-scrapbook-v2';
function load(){try{return {...starter,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return starter}}
function save(data){try{localStorage.setItem(KEY,JSON.stringify(data))}catch{alert('Your browser storage is full. Try using smaller photos.')}}
function Character({kind='happy'}){return <div className={`character ${kind}`} aria-label="cute cartoon character"><div className="char-hair"/><div className="char-face"><i/><i/><b/><span/></div><div className="char-body"/><div className="char-arm left"/><div className="char-arm right"/><div className="char-leg one"/><div className="char-leg two"/></div>}
function Gift({onClick,opened}){return <motion.button className={`gift ${opened?'opened':''}`} onClick={onClick} whileHover={{y:-8,rotate:-2}} whileTap={{scale:.94}} aria-label="Open gift"><span className="gift-lid"/><span className="gift-bow">♧</span><span className="gift-box"/><span className="gift-ribbon"/><span className="gift-heart">♥</span></motion.button>}
function App(){
 const [data,setData]=useState(load),[screen,setScreen]=useState('intro'),[noCount,setNoCount]=useState(0),[opened,setOpened]=useState(-1),[letter,setLetter]=useState(0),[candles,setCandles]=useState(true),[editor,setEditor]=useState(false),[lightbox,setLightbox]=useState(null),[dragging,setDragging]=useState(false),[musicOn,setMusicOn]=useState(false);
 const audio = useRef(null);
const importInput = useRef(null);

const exportCustomisations = () => {
  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: 'application/json' }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'birthday-customisations.json';

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
};

const importCustomisations = (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);

      if (!imported || typeof imported !== 'object' || Array.isArray(imported)) {
        throw new Error('Invalid backup');
      }

      const restored = { ...starter, ...imported };

      if (
        !Array.isArray(restored.photos) ||
        !Array.isArray(restored.letters) ||
        !Array.isArray(restored.giftMessages)
      ) {
        throw new Error('Invalid backup data');
      }

      setData(restored);
      alert('Your birthday customisations have been imported successfully! ❤️');
    } catch {
      alert('Could not import this file. Please select a valid birthday backup.');
    }

    e.target.value = '';
  };

  reader.readAsText(file);
}; const update=(k,v)=>setData(d=>({...d,[k]:v}));
 useEffect(()=>{save(data)},[data]);
 useEffect(()=>{if(data.music){audio.current=new Audio(data.music);audio.current.loop=true;audio.current.volume=.35;if(musicOn)audio.current.play().catch(()=>{});else audio.current.pause()}},[data.music,musicOn]);
 const go=s=>{setScreen(s);setOpened(-1);window.scrollTo({top:0,behavior:'smooth'})};
 const yes=()=>go('question');
 const addPhotos=files=>{const list=[...files].filter(f=>f.type.startsWith('image/'));list.forEach(file=>{const r=new FileReader();r.onload=()=>setData(d=>({...d,photos:[...d.photos,{id:crypto.randomUUID(),src:r.result,caption:'A favourite memory',date:'',description:''}].slice(0,30)}));r.readAsDataURL(file)})};
 const changePhoto=(id,k,v)=>update('photos',data.photos.map(p=>p.id===id?{...p,[k]:v}:p));
 const screens=['intro','dare','question','gifts','birthday','wish','gifts2','memories','letter','final'];
 const next=()=>go(screens[Math.min(screens.indexOf(screen)+1,screens.length-1)]);
 const prev=()=>go(screens[Math.max(screens.indexOf(screen)-1,0)]);
 const frame=(children,extra='')=><div className={`scene ${extra}`}><div className="gingham"/><div className="paper"><div className="paper-inner">{children}</div></div><div className="scene-footer"><span>made with ♥</span><span>{screens.indexOf(screen)+1} / {screens.length}</span></div></div>;
 const photo=(p,i)=><button className={`polaroid p${i%5}`} key={p.id} onClick={()=>setLightbox(p)}><img src={p.src} alt={p.caption}/><span>{p.caption||'Our memory ♥'}</span></button>;
 return <div className="app" style={{'--accent':data.accent,'--paper':data.paper}}>
  <header className="topbar"><div className="brand">♥ little birthday scrapbook</div><div className="top-actions"><button className="sound" onClick={()=>{setMusicOn(!musicOn);if(!data.music)alert('Add a music file in Customise first.')}} title="Toggle music"><Music size={17}/>{musicOn?'Music on':'Music off'}</button><button className="edit-open" onClick={()=>setEditor(true)}><Settings size={17}/> Customise</button></div></header>
  <main><AnimatePresence mode="wait"><motion.div key={screen} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-15}} transition={{duration:.35}}>
   {screen==='intro'&&frame(<><div className="arched">{data.opening}</div><Character/><h2>{data.openingQuestion}</h2><div className="buttons"><button className="red-btn" onClick={yes}>{data.yesText}</button><motion.button className="red-btn ghost" animate={noCount>0?{x:[0,30,-22,18,0],rotate:[0,8,-8,5,0]}:{}} onClick={()=>{setNoCount(n=>n+1);go('dare')}}>{data.noText}</motion.button></div><div className="tiny-doodle">♡ ✿ ♡</div></>,'intro')}
   {screen==='dare'&&frame(<><h1 className="shout">HOW DARE YOU?</h1><Character kind="shocked"/><button className="red-btn" onClick={()=>go('intro')}>{data.tryAgain}</button></>,'dare')}
   {screen==='question'&&frame(<><h1 className="arched">Are you really excited?</h1><Character kind="side"/><div className="buttons"><button className="red-btn" onClick={()=>go('gifts')}>YES!! ♥</button><button className="red-btn" onClick={()=>go('gifts')}>YES YES!!</button></div></>,'question')}
   {(screen==='gifts'||screen==='gifts2')&&frame(<><h1 className="arched gift-heading">{data.giftsTitle}</h1><div className="gifts">{[0,1,2].map(i=><div className="gift-wrap" key={i}><Gift opened={opened===i} onClick={()=>setOpened(i)}/>{opened===i&&<motion.div className="gift-note" initial={{opacity:0,y:20}} animate={{opacity:1,y:-10}}>{data.giftMessages[i]}</motion.div>}</div>)}</div><h2 className="click-on">{data.giftInstruction}</h2>{opened>=0&&<button className="red-btn continue" onClick={()=>go(screen==='gifts'?'birthday':'memories')}>OPEN YOUR SURPRISE ♥</button>}</>,'gift-screen')}
   {screen==='birthday'&&frame(<div className="birthday-layout"><div className="birthday-copy"><div className="small-script">it's your special day</div><h1>{data.birthdayTitle.split(' ')[0]}<br/><em>{data.birthdayTitle.split(' ').slice(1).join(' ')||'Birthday'}</em></h1><div className="name-ribbon">{data.name}</div><p>{data.birthdayWish}</p><span className="sparkles">✦ ✧ ♥ ✧ ✦</span></div><div className="birthday-photo">{data.photos[0]?<img src={data.photos[0].src}/>:<div className="photo-placeholder"><span>your favourite<br/>photo goes here</span>♥</div>}<span className="tape"/></div><div className="corner-cartoon">♥</div><button className="red-btn next-btn" onClick={()=>go('wish')}>NEXT ♥</button></div>,'birthday')}
   {screen==='wish'&&frame(<><h1 className="shout">{data.makeWish}</h1><div className="cake-area"><div className="balloon b1">♥</div><div className="balloon b2">♡</div><div className="cake"><div className="candles">{[0,1,2,3,4].map(i=><span key={i} className="candle"><i className={candles?'flame':'out'}/></span>)}</div><div className="icing">♡ ♡ ♡</div><div className="cake-top"/><div className="cake-bottom"/></div></div><p className="wish-instruction">{candles?'Close your eyes and tap to blow out the candles!':'Your wish is on its way ✨'}</p><button className="red-btn" onClick={()=>{if(candles){setCandles(false);setTimeout(()=>go('gifts2'),1800)}else go('gifts2')}}>{candles?'BLOW THE CANDLES':'CONTINUE ♥'}</button></>,'wish-screen')}
   {screen==='memories'&&frame(<><h1 className="memory-title">{data.memoriesTitle}</h1><div className="memory-line"/><div className="memory-grid">{data.photos.length?data.photos.map((p,i)=>photo(p,i)):<div className="empty-memories"><span>♡</span><p>Your favourite moments belong here.</p><button className="red-btn" onClick={()=>setEditor(true)}>ADD PHOTOS</button></div>}</div><div className="memory-bottom">little moments, big memories ♥</div><button className="red-btn next-btn" onClick={()=>{setLetter(0);go('letter')}}>READ MY LETTER ♥</button></>,'memories-screen')}
   {screen==='letter'&&frame(<><div className="letter-page"><div className="letter-kicker">{letter===0?'My favourite person':`A little more love · ${letter+1}`}</div><h1>{data.letterHeading}</h1><div className="letter-body">{(data.letters[letter]||'').split('\n').map((line,i)=><p key={i}>{line||' '}</p>)}</div><div className="letter-sign">Love always, ♥</div><Character kind="tiny"/></div><div className="letter-nav"><button onClick={()=>setLetter(Math.max(0,letter-1))} disabled={letter===0}><ChevronLeft/></button><span>{letter+1} / {data.letters.length}</span><button onClick={()=>letter<data.letters.length-1?setLetter(letter+1):go('final')}><ChevronRight/></button></div></>,'letter-screen')}
   {screen==='final'&&frame(<><div className="final-heart">♥</div><h1 className="final-message">{data.finalWish}</h1><Character kind="tiny"/><div className="floating-hearts">♡　♥　♡　✦　♥</div><button className="red-btn" onClick={()=>go('intro')}><RotateCcw size={15}/> EXPERIENCE AGAIN</button></>,'final-screen')}
  </motion.div></AnimatePresence></main>
  <footer className="bottom-nav"><button onClick={prev} disabled={screen==='intro'}><ChevronLeft size={17}/> Back</button><span>for {data.name}</span><button onClick={next} disabled={screen==='final'}>Next <ChevronRight size={17}/></button></footer>
  <AnimatePresence>{editor&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><motion.aside className="editor" initial={{x:500}} animate={{x:0}} exit={{x:500}}><div className="editor-head"><div><small>YOUR CREATIVE STUDIO</small><h2>Customise your surprise ♥</h2></div><button onClick={()=>setEditor(false)}><X/></button></div><div className="editor-scroll">
   <section><h3>♡ Your person</h3><label>Boyfriend's name<input value={data.name} onChange={e=>update('name',e.target.value)}/></label><label>Opening heading<input value={data.opening} onChange={e=>update('opening',e.target.value)}/></label><label>Opening question<input value={data.openingQuestion} onChange={e=>update('openingQuestion',e.target.value)}/></label><label>YES button<input value={data.yesText} onChange={e=>update('yesText',e.target.value)}/></label><label>NO button<input value={data.noText} onChange={e=>update('noText',e.target.value)}/></label></section>
   <section><h3>🎂 Birthday page</h3><label>Birthday heading<input value={data.birthdayTitle} onChange={e=>update('birthdayTitle',e.target.value)}/></label><label>Birthday wish<textarea value={data.birthdayWish} onChange={e=>update('birthdayWish',e.target.value)}/></label><label>Make a wish heading<input value={data.makeWish} onChange={e=>update('makeWish',e.target.value)}/></label><label>Final wish<textarea value={data.finalWish} onChange={e=>update('finalWish',e.target.value)}/></label></section>
   <section><h3>🎁 Gifts</h3><label>Gift heading<input value={data.giftsTitle} onChange={e=>update('giftsTitle',e.target.value)}/></label><label>Instruction<input value={data.giftInstruction} onChange={e=>update('giftInstruction',e.target.value)}/></label>{data.giftMessages.map((m,i)=><label>Gift {i+1} message<textarea value={m} onChange={e=>update('giftMessages',data.giftMessages.map((x,j)=>j===i?e.target.value:x))}/></label>)}</section>
   <section><h3>📷 Memories & photos</h3><div className={`dropzone ${dragging?'drag':''}`} onDragOver={e=>{e.preventDefault();setDragging(true)}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false);addPhotos(e.dataTransfer.files)}}><Upload/><b>Drop photos here</b><span>or choose from your device · up to 30 photos</span><input type="file" accept="image/*" multiple onChange={e=>addPhotos(e.target.files)}/></div><p className="hint">{data.photos.length} photos added. Tap a photo in the scrapbook to preview it.</p>{data.photos.map((p,i)=><div className="photo-edit" key={p.id}><img src={p.src}/><div><input value={p.caption} placeholder="Caption" onChange={e=>changePhoto(p.id,'caption',e.target.value)}/><input value={p.date} placeholder="Date (optional)" onChange={e=>changePhoto(p.id,'date',e.target.value)}/><input value={p.description} placeholder="Description (optional)" onChange={e=>changePhoto(p.id,'description',e.target.value)}/><div className="photo-tools"><button onClick={()=>{const arr=[...data.photos];if(i>0)[arr[i-1],arr[i]]=[arr[i],arr[i-1]];update('photos',arr)}}>↑</button><button onClick={()=>{const arr=[...data.photos];if(i<arr.length-1)[arr[i+1],arr[i]]=[arr[i],arr[i+1]];update('photos',arr)}}>↓</button><button className="delete" onClick={()=>update('photos',data.photos.filter(x=>x.id!==p.id))}><Trash2 size={14}/></button></div></div></div>)}</section>
   <section><h3>💌 Love letter</h3><label>Letter greeting<input value={data.letterHeading} onChange={e=>update('letterHeading',e.target.value)}/></label>{data.letters.map((l,i)=><label>Letter page {i+1}<textarea rows="7" value={l} onChange={e=>update('letters',data.letters.map((x,j)=>j===i?e.target.value:x))}/></label>)}<button className="add-page" onClick={()=>update('letters',[...data.letters,'Write another page of your letter here...'])}><Plus size={15}/> Add letter page</button></section>
   <section><h3>🎨 Look & music</h3><label>Accent colour<input type="color" value={data.accent} onChange={e=>update('accent',e.target.value)}/></label><label>Paper colour<input type="color" value={data.paper} onChange={e=>update('paper',e.target.value)}/></label><label className="music-upload"><Music size={16}/> Background music (MP3/audio)<input type="file" accept="audio/*" onChange={e=>{const f=e.target.files[0];if(f){const r=new FileReader();r.onload=()=>update('music',r.result);r.readAsDataURL(f)}}}/></label>{data.music&&<button className="remove-music" onClick={()=>{update('music','');setMusicOn(false)}}>Remove music</button>}</section>
   <section><h3>👀 Preview & reset</h3><p className="hint">Your edits are saved automatically in this browser. Use Preview to close the editor and experience the website.</p><button
  className="preview-btn"
  onClick={exportCustomisations}
  style={{ marginBottom: '10px' }}
>
  <Upload size={16} />
  Download my customisations
</button>

<input
  ref={importInput}
  type="file"
  accept=".json,application/json"
  style={{ display: 'none' }}
  onChange={importCustomisations}
/>

<button
  className="preview-btn"
  onClick={() => importInput.current?.click()}
  style={{ marginBottom: '12px' }}
>
  <Upload size={16} />
  Import my customisations
</button><button className="preview-btn" onClick={()=>setEditor(false)}><Eye size={16}/> Preview website</button><button className="reset-btn" onClick={()=>{if(confirm('Reset all customisations to the original sample?')){setData(starter);localStorage.removeItem(KEY)}}}>Reset sample content</button></section>
  </div></motion.aside></motion.div>}</AnimatePresence>
  <AnimatePresence>{lightbox&&<motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)}><button className="lightbox-close"><X/></button><img src={lightbox.src}/><div>{lightbox.caption}{lightbox.date&&` · ${lightbox.date}`}<small>{lightbox.description}</small></div></motion.div>}</AnimatePresence>
 </div>
}

createRoot(document.getElementById('root')).render(<App/>);