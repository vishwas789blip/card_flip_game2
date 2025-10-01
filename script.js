(function(){
  const iconSets = {
    easy: ["🍎","🍌","🍇","🍓"],
    medium: ["🍎","🍌","🍇","🍓","🍍","🥝","🍑","🍒"],
    hard: ["🍎","🍌","🍇","🍓","🍍","🥝","🍑","🍒","🥭","🥥","🍉","🍐"]
  };

  const board = document.getElementById('board');
  const movesEl = document.getElementById('moves');
  const matchesEl = document.getElementById('matches');
  const timerEl = document.getElementById('timer');
  const resetBtn = document.getElementById('reset');
  const winModal = document.getElementById('winModal');
  const winStats = document.getElementById('winStats');
  const closeModal = document.getElementById('closeModal');
  const levelModal = document.getElementById('levelModal');
  const startModal = document.getElementById('startModal');
  const startBtn = document.getElementById('startBtn');

  let icons = [];
  let first=null, second=null, lock=false;
  let moves=0, matches=0;
  let timer=0, timerInterval=null;
  let selectedLevel=null;

  function init(level){
    icons = iconSets[level];
    const deck = shuffle([...icons, ...icons]);
    board.innerHTML = '';
    first=second=null; lock=false;
    moves=matches=timer=0;
    movesEl.textContent = 'Moves: 0';
    matchesEl.textContent = 'Matches: 0';
    timerEl.textContent = 'Time: 0s';
    clearInterval(timerInterval);
    startTimer();

    if(level==="easy") board.style.gridTemplateColumns="repeat(4,1fr)";
    if(level==="medium") board.style.gridTemplateColumns="repeat(4,1fr)";
    if(level==="hard") board.style.gridTemplateColumns="repeat(6,1fr)";

    deck.forEach(symbol=>{
      const card = document.createElement('div');
      card.className = 'card';
      card.dataset.icon = symbol;
      card.innerHTML = `
        <div class="inner">
          <div class="face front">${symbol}</div>
          <div class="face back"></div>
        </div>`;
      card.addEventListener('click', onCardClick);
      board.appendChild(card);
    });
  }

  function startTimer(){
    timerInterval = setInterval(()=>{
      timer++;
      timerEl.textContent = `Time: ${timer}s`;
    },1000);
  }

  function onCardClick(e){
    const card = e.currentTarget;
    if(lock || card.classList.contains('matched') || card===first) return;
    card.classList.add('flipped');
    if(!first){ first=card; return; }
    second=card; lock=true;
    moves++; movesEl.textContent=`Moves: ${moves}`;

    if(first.dataset.icon===second.dataset.icon){
      first.classList.add('matched');
      second.classList.add('matched');
      matches++; matchesEl.textContent=`Matches: ${matches}`;
      resetTurn();
      if(matches===icons.length){ clearInterval(timerInterval); showWin(); }
    } else {
      setTimeout(()=>{
        first.classList.remove('flipped');
        second.classList.remove('flipped');
        resetTurn();
      },700);
    }
  }

  function resetTurn(){ first=null; second=null; lock=false; }

  function shuffle(array){
    for(let i=array.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [array[i],array[j]]=[array[j],array[i]];
    }
    return array;
  }

  function showWin(){
    winStats.textContent=`You finished in ${moves} moves and ${timer}s!`;
    winModal.classList.remove('hidden');
  }

  // Event Listeners
  resetBtn.addEventListener('click', ()=>{
    levelModal.classList.remove('hidden');
  });

  closeModal.addEventListener('click', ()=>{
    winModal.classList.add('hidden');
    levelModal.classList.remove('hidden');
  });

  document.querySelectorAll('.level-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      selectedLevel = btn.dataset.level;
      levelModal.classList.add('hidden');
      startModal.classList.remove('hidden');
    });
  });

  startBtn.addEventListener('click', ()=>{
    startModal.classList.add('hidden');
    init(selectedLevel);
  });

})();
