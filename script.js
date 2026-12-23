(function(){
var page=document.body.getAttribute('data-page');

/* Highlight the current page in the menu */
document.querySelectorAll('nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-p')===page)});

/* Music player (every page). Swap in your own public Apple Music playlist link here. */
var PLAYLIST='https://music.apple.com/us/playlist/k-pop-throwback/pl.c43266de1cc742f39c91d6b1f7c9fd88';
var btn=document.getElementById('mpBtn'),panel=document.getElementById('mpPanel'),fr=document.getElementById('mpFrame');
document.getElementById('mpLink').href=PLAYLIST;
btn.addEventListener('click',function(){
var open=panel.hidden;panel.hidden=!open;btn.setAttribute('aria-expanded',open);
if(open&&!fr.src){fr.src=PLAYLIST.replace('music.apple.com','embed.music.apple.com')}
});

/* Join page: carries typed answers over to the Google Form */
if(page==='join'){
var FORM_URL='https://docs.google.com/forms/d/e/1FAIpQLSduhaWl7bnahO7lkUK1AJ92ou8GgUzU5-Qhq-Pbid8J9zsb9w/viewform';
var E=[['aName','129721834'],['aCity','127014061'],['aDisc','308565571'],['aDid','697410270'],['aGm','309726380'],['aMail','1011577583']];
document.getElementById('apply').addEventListener('click',function(){
var q=['usp=pp_url'];
E.forEach(function(p){var v=document.getElementById(p[0]).value.trim();if(v)q.push('entry.'+p[1]+'='+encodeURIComponent(v))});
window.open(FORM_URL+'?'+q.join('&'),'_blank','noopener');
});
}

/* Payment page: passcode gate and PayBot links */
if(page==='pay'){
var PAY={pay6:'',pay12:''};  /* paste the two PayBot links between the quotes */
var SALT='lsh75-v1:',PASS_HASH='aceba1d19303a8b45848a3306e72afab6def6fcd0973a0cbc7edd7e687eeac36';
['pay6','pay12'].forEach(function(id){var a=document.getElementById(id),u=PAY[id];if(u){a.href=u;a.target='_blank';a.rel='noopener';a.textContent='Pay with PayBot';a.classList.remove('soon')}});
var sha=function(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(SALT+t.trim().toLowerCase())).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')})};
var tryUnlock=function(){var m=document.getElementById('pwMsg');
if(!window.crypto||!crypto.subtle){m.textContent='This page needs a secure connection. Open the official club link.';return}
sha(document.getElementById('pw').value).then(function(h){if(h===PASS_HASH){document.getElementById('lock').hidden=true;document.getElementById('open').hidden=false;window.scrollTo(0,0)}else{m.textContent='That passcode didn’t work. Ask an officer in Discord.'}})};
document.getElementById('pwBtn').addEventListener('click',tryUnlock);
document.getElementById('pw').addEventListener('keydown',function(e){if(e.key==='Enter')tryUnlock()});
}
})();
