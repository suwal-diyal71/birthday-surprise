const screens = [...document.querySelectorAll('.screen')];
  function show(id) {
    screens.forEach(s => s.classList.toggle('active', s.id === id));
    window.scrollTo({top:0,behavior:'smooth'});
  }
  document.getElementById('envelope').addEventListener('click', () => {
    document.getElementById('envelope').classList.add('open');
    setTimeout(() => show('letter'), 450);
  });
  document.getElementById('toCake').addEventListener('click', () => show('cake'));
  document.getElementById('blow').addEventListener('click', () => {
    document.querySelectorAll('.flame').forEach(f => f.classList.add('out'));
    document.getElementById('cakeTitle').textContent = 'Wish made? ✨';
    document.getElementById('instruction').textContent = 'Now for the best part… time to cut the cake!';
    document.getElementById('blow').classList.add('hidden');
    document.getElementById('cut').classList.remove('hidden');
    burst();
  });
  document.getElementById('cut').addEventListener('click', () => {
    document.getElementById('cakeStage').classList.add('cut');
    document.getElementById('cakeTitle').textContent = 'Cake-cutting time! 🍰';
    document.getElementById('instruction').textContent = 'A little sweetness for your special day.';
    document.getElementById('cut').classList.add('hidden');
    document.getElementById('final').classList.remove('hidden');
    burst();
  });
  function burst() {
    const colors = ['#e88d91','#f7d36e','#9ec6b0','#c7a4d8','#fffaf0'];
    for (let i=0;i<55;i++) {
      const bit=document.createElement('i');
      bit.className='confetti';
      bit.style.left=Math.random()*100+'vw';
      bit.style.background=colors[Math.floor(Math.random()*colors.length)];
      bit.style.animationDelay=Math.random()*.55+'s';
      bit.style.transform=`rotate(${Math.random()*180}deg)`;
      document.body.appendChild(bit);
      setTimeout(()=>bit.remove(),3500);
    }
  }