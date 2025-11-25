// Semplice logica per Carta Forbice Sasso vs AI
const choices = ['carta','forbice','sasso'];
const emoji = {carta: '✋', forbice: '✌️', sasso: '✊'};

const qs = sel => document.querySelector(sel);
const qsa = sel => Array.from(document.querySelectorAll(sel));

let playerScore = 0, aiScore = 0, ties = 0;

function aiChoice(){
  return choices[Math.floor(Math.random()*choices.length)];
}

function decide(player, ai){
  if(player === ai) return 'pareggio';
  // Carta batte Sasso; Sasso batte Forbice; Forbice batte Carta
  if((player === 'carta' && ai === 'sasso') ||
     (player === 'sasso' && ai === 'forbice') ||
     (player === 'forbice' && ai === 'carta')){
    return 'vittoria';
  }
  return 'sconfitta';
}

function updateScoreboard(){
  qs('#player-score').textContent = playerScore;
  qs('#ai-score').textContent = aiScore;
  qs('#ties').textContent = ties;
}

function flashResult(resultText, cls){
  const resultEl = qs('#result');
  resultEl.textContent = resultText;
  resultEl.classList.add(cls);
  setTimeout(()=> resultEl.classList.remove(cls), 800);
}

function play(player){
  const ai = aiChoice();
  const outcome = decide(player, ai);

  // reset choice classes
  qsa('.choice').forEach(b=>{ b.classList.remove('win','lose'); });

  const playerBtn = qsa(`.choice[data-choice="${player}"]`)[0];
  const aiBtn = qsa(`.choice[data-choice="${ai}"]`)[0];

  if(outcome === 'vittoria'){
    playerScore++;
    playerBtn?.classList.add('win');
    if(aiBtn) aiBtn.classList.add('lose');
    flashResult(`Hai vinto! ${emoji[player]} vs ${emoji[ai]}`,'win');
  } else if(outcome === 'sconfitta'){
    aiScore++;
    playerBtn?.classList.add('lose');
    if(aiBtn) aiBtn.classList.add('win');
    flashResult(`Hai perso... ${emoji[player]} vs ${emoji[ai]}`,'lose');
  } else {
    ties++;
    playerBtn?.classList.add('win');
    if(aiBtn) aiBtn.classList.add('win');
    flashResult(`Pareggio ${emoji[player]} = ${emoji[ai]}`,'tie');
  }

  updateScoreboard();
}

function reset(){ playerScore = aiScore = ties = 0; updateScoreboard(); qs('#result').textContent = 'Scegli una mossa per iniziare'; qsa('.choice').forEach(b=>b.classList.remove('win','lose')); }

// Wiring
document.addEventListener('DOMContentLoaded', ()=>{
  qsa('.choice').forEach(btn=>{
    btn.addEventListener('click', ()=> play(btn.dataset.choice));
  });
  qs('#reset').addEventListener('click', reset);
  updateScoreboard();
});
