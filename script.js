document.getElementById('copy').addEventListener('click', async e => {
  const b = e.currentTarget, t = document.getElementById('email').textContent;
  try { await navigator.clipboard.writeText(t); b.textContent = 'Copiado!'; }
  catch { const r = document.createRange(); r.selectNodeContents(document.getElementById('email'));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selecionado, use Ctrl+C'; }
  setTimeout(() => b.textContent = 'Copiar e-mail', 2000);
});
