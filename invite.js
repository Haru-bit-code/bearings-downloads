(() => {
  const code=document.getElementById('code'),button=document.getElementById('copy');
  const status=document.getElementById('status'),help=document.getElementById('help');
  const label=button.querySelector('span');
  let reset;
  function load(){
    const hash=location.hash;
    if(hash==='#setup')return;
    const token=new URLSearchParams(hash.slice(1)).get('invite');
    if(!token && !hash.includes('invite'))return;
    // Scrub the bearer value from the address bar before any outbound navigation.
    history.replaceState(null,'',location.pathname);
    clearTimeout(reset);
    const valid=/^BR-[a-zA-Z0-9_-]{24}$/.test(token||'');
    code.hidden=button.hidden=!valid;
    code.textContent=valid?token:'';
    label.textContent='Copy code';
    status.textContent=valid?'Your private invitation':'Incomplete invitation';
    help.textContent=valid?'Copy this code, then use it in the app to create your account. Keep it private.':'Ask the sender for the complete link. You can still download and sign in.';
  }
  button.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(code.textContent);
      label.textContent='Copied';
      clearTimeout(reset);reset=setTimeout(()=>label.textContent='Copy code',3000);
    }catch{
      const range=document.createRange();range.selectNodeContents(code);
      const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
      help.textContent='Copy the selected code manually, then paste it into the app.';
    }
  });
  label.setAttribute('aria-live','polite');
  window.addEventListener('hashchange',load);
  load();
})();
