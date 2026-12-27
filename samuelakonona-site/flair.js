(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-flair');
  document.addEventListener('DOMContentLoaded', function(){
    // Scroll reveal
    var targets = document.querySelectorAll('main section.level2, main .stats, main .quarto-layout-panel, main .exploring');
    if ('IntersectionObserver' in window && !reduce){
      var io = new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
      }, {threshold:0.08});
      targets.forEach(function(t){ t.classList.add('reveal'); io.observe(t); });
    } else { targets.forEach(function(t){ t.classList.add('reveal','in'); }); }

    // Count-up numbers
    var nums = document.querySelectorAll('.stat .num[data-count]');
    function run(el){
      var end = parseInt(el.getAttribute('data-count'),10), suf = el.getAttribute('data-suffix')||'';
      if (reduce){ el.textContent = end+suf; return; }
      var t0 = null, dur = 1100;
      function step(ts){ if(!t0) t0 = ts; var p = Math.min((ts-t0)/dur,1), v = Math.round(end*(1-Math.pow(1-p,3)));
        el.textContent = v+suf; if(p<1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window){
      var io2 = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ run(e.target); io2.unobserve(e.target);} }); }, {threshold:0.6});
      nums.forEach(function(n){ io2.observe(n); });
    }


    // Rotating photo gallery in the profile sidebar
    var g = document.querySelector('.side-gallery'), side = document.querySelector('.about-entity');
    if (g && side){
      var figs = Array.prototype.slice.call(g.querySelectorAll('figure'));
      var frame = document.createElement('div'); frame.className = 'sg-frame';
      figs.forEach(function(f){ frame.appendChild(f); });
      var cap = document.createElement('div'); cap.className = 'sg-cap'; frame.appendChild(cap);
      var dots = document.createElement('div'); dots.className = 'sg-dots';
      g.appendChild(frame); g.appendChild(dots);
      var cur = 0, timer = null;
      function show(i){
        cur = (i + figs.length) % figs.length;
        figs.forEach(function(f,k){ f.classList.toggle('active', k===cur); });
        Array.prototype.forEach.call(dots.children, function(d,k){ d.classList.toggle('active', k===cur); });
        cap.textContent = figs[cur].getAttribute('data-caption') || '';
      }
      figs.forEach(function(f,k){
        var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label','Show photo '+(k+1));
        b.addEventListener('click', function(){ show(k); restart(); }); dots.appendChild(b);
      });
      function start(){ if(!reduce && figs.length>1) timer = setInterval(function(){ show(cur+1); }, 4500); }
      function stop(){ if(timer){ clearInterval(timer); timer = null; } }
      function restart(){ stop(); start(); }
      g.addEventListener('mouseenter', stop); g.addEventListener('mouseleave', start);
      side.appendChild(g);
      show(0); start();
    }

    // Typed line
    var el = document.querySelector('.exploring .typed');
    if (el && !reduce){
      var words = (el.getAttribute('data-words')||'').split('|').filter(Boolean), w = 0, c = 0, del = false;
      if (words.length){
        el.textContent = '';
        (function tick(){
          var word = words[w];
          if (!del){ c++; el.textContent = word.slice(0,c); if (c === word.length){ del = true; return setTimeout(tick, 1800); } }
          else { c--; el.textContent = word.slice(0,c); if (c === 0){ del = false; w = (w+1)%words.length; } }
          setTimeout(tick, del ? 28 : 55);
        })();
      }
    }
  });
})();
