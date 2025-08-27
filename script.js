
    // Footer year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Portfolio lightbox logic
    const portfolio = document.querySelectorAll('.portfolio-grid img');
    const lightbox = document.getElementById('lightbox');
    const lbContent = document.getElementById('lbContent');

    portfolio.forEach(item=>{
      item.addEventListener('click', ()=>{
        const type = item.dataset.type || 'image';
        const src = item.dataset.src || item.src;
        lbContent.innerHTML='';
        if(type==='video'){
          const v = document.createElement('video');
          v.src = src; v.controls = true; v.autoplay = true; v.style.maxWidth='100%';
          lbContent.appendChild(v);
        } else {
          const img = document.createElement('img'); img.src = src; img.alt=''; img.style.maxWidth='100%';
          lbContent.appendChild(img);
        }
        lightbox.classList.remove('hidden');
      });
    });
    function closeLB(e){
      if(e.target.id === 'lightbox' || e.target === lbContent){
        lightbox.classList.add('hidden'); lbContent.innerHTML='';
      } else if(e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO'){
        // don't close when clicking media
      } else {
        lightbox.classList.add('hidden'); lbContent.innerHTML='';
      }
    }

    // Booking form (demo only) - just shows a message and logs data
    document.getElementById('bookingForm').addEventListener('submit', function(e){
      e.preventDefault();
      const data = {
        name: document.getElementById('fullname').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        service: document.getElementById('serviceType').value,
        details: document.getElementById('details').value
      };
      if(!data.name || !data.phone){alert('Name & phone required');return}
      document.getElementById('bookMsg').style.display='block';
      console.log('Booking request:',data);
      // In production — send this data to server or Google Sheets / email API
      // clear form optionally
      // this.reset();
    });

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', function(e){
        const href = this.getAttribute('href');
        if(href === '#') return;
        if(href.startsWith('#')){
          e.preventDefault();
          const target = document.querySelector(href);
          if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
        }
      });
    });
  