(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var mouse = { x: -9999, y: -9999, nx: 0, ny: 0 };
  var scrollY = window.scrollY || 0;

  /* ---------- DATA ---------- */
  var PROJECTS = [
    { id: 'anino', name: 'Anino Cloud', no: '01', cats: ['brand'], img: 'https://raw.githubusercontent.com/aninocloud-svg/addi-portfolio/main/anino.png', bg: '#000000', fg: '#00CCFF',
      ind: 'Information Technology, Digital Solutions & Business Technology',
      tag: 'A modern identity for a digital solutions company.',
      over: 'Anino Cloud is a digital solutions company that helps businesses improve their operations, strengthen their digital presence and adopt modern technology, from startups setting up online to established organisations that need more advanced digital infrastructure.',
      offers: ['Website design and development', 'Custom software', 'Business and web applications', 'UI/UX design', 'Cloud solutions', 'Business process automation', 'Digital transformation consulting', 'System integration'],
      concept: 'The direction focuses on technology, innovation, reliability and simplicity: a professional, approachable image that appeals to small enterprises, startups and corporate clients alike.',
      obj: ['Develop a modern, technology-oriented brand identity', 'Communicate innovation without unnecessary complication', 'Create a professional identity suitable for corporate clients', 'Establish visual consistency across digital and print', 'Build a brand that grows with the company’s services'],
      apps: ['Corporate website and landing pages', 'Software and application interfaces', 'Company presentations and proposals', 'Social media marketing', 'Digital advertisements', 'Business cards and letterheads', 'Email signatures'],
      role: ['Worked on the visual identity and branding direction', 'Developed logo and corporate design concepts', 'Explored modern technology-inspired visual elements', 'Focused on professional presentation and consistency', 'Considered how the identity translates across digital products'],
      pal: [['#000000', 'Black', 3], ['#00CCFF', 'Cyan', 2], ['#8C8C8C', 'Grey', 1]] },
    { id: 'lobonyx', name: 'LOBONYX', no: '02', cats: ['brand'], img: 'https://raw.githubusercontent.com/aninocloud-svg/addi-portfolio/main/lobonyx.png', bg: '#000000', fg: '#FFFFFF',
      ind: 'Sports, Football Development & Athlete Training',
      tag: 'Wolf and onyx: a minimalist sports brand built to expand.',
      over: 'Lobonyx is a sports development brand built around football education, player development, athletic performance and long-term sporting excellence. As an academy it runs structured programmes for young players, aiming to develop disciplined, confident, well-rounded athletes.',
      offers: ['Technical development', 'Tactical understanding', 'Physical development', 'Mental development', 'Team development', 'Individual player development'],
      concept: 'Lobo is the wolf: intelligence, teamwork, leadership, discipline and instinct. Onyx is the gemstone: strength, elegance, resilience and timelessness. The logo combines both in a minimalist mark. Palette: black, white, burgundy and dark green.',
      obj: ['Create a simple, memorable, recognisable logo', 'Combine wolf and onyx in one distinctive identity', 'Establish a professional sports brand, not a conventional academy look', 'Stay relevant as the business expands into other sports', 'Scale to sportswear, uniforms, merchandise, digital and signage'],
      apps: ['Football kits and training uniforms', 'Academy merchandise and sportswear', 'Social media and digital advertising', 'Business stationery and documents', 'Banners, signage and promotional materials', 'Future sports divisions'],
      role: ['Developed the primary logo concept and visual direction', 'Explored the wolf and onyx symbolism', 'Designed a minimalist, versatile identity', 'Worked on colour combinations and consistency', 'Planned for future expansion and practical applications'],
      pal: [['#000000', 'Black', 3], ['#FFFFFF', 'White', 2], ['#830C24', 'Burgundy', 2], ['#003D3D', 'Dark green', 2], ['#FEEFDD', 'Cream', 1]] },
    { id: 'dashpro', name: 'Dash Pro', no: '03', cats: ['brand'], img: 'https://raw.githubusercontent.com/aninocloud-svg/addi-portfolio/main/dashpro.png', bg: '#F4EEE9', fg: '#755161',
      ind: 'Food & Beverage, Healthy Eating, Café & Meal Solutions',
      tag: 'Food branding and packaging with energy and freshness.',
      over: 'Dash Pro is a food and lifestyle brand for customers who value convenience, quality, variety and healthier eating. It brings the convenience of a modern café together with lifestyle-led food choices for fitness enthusiasts, busy professionals and anyone after balanced meals.',
      offers: ['Healthy food and meals', 'Salads, bowls and protein-rich options', 'Hot and cold beverages', 'Snacks, sandwiches and wraps', 'Ready-to-eat products', 'Food for active lifestyles'],
      concept: 'Energy, freshness, convenience and modern food culture. The identity says this is more than a traditional café: a modern food destination where convenience, variety and lifestyle meet, with strong recognition and appetising presentation.',
      obj: ['Develop a modern, memorable food brand', 'Communicate freshness and quality', 'Be recognisable across packaging and café materials', 'Create an attractive language for digital marketing', 'Keep the café, packaging and online presence consistent'],
      apps: ['Primary logo and variations', 'Menus and food catalogues', 'Packaging and takeaway containers', 'Product labels and stickers', 'Social media posts and campaigns', 'Delivery packaging', 'Banners and posters'],
      role: ['Developed visual branding concepts for the food business', 'Worked on logo design and brand presentation', 'Explored colours and typography suited to food', 'Created promotional and marketing design concepts', 'Considered digital and physical packaging applications'],
      links: [['https://adnanakram1390-svg.github.io/Dashpro-website/', 'Visit the Dash Pro website']],
      pal: [['#F4EEE9', 'Oat', 2], ['#DDCAB3', 'Sand', 2], ['#755161', 'Plum', 2], ['#014C4C', 'Deep teal', 2]] },
    { id: 'diwan', name: 'Al Diwan Estates', no: '04', cats: ['brand'], img: 'https://raw.githubusercontent.com/aninocloud-svg/addi-portfolio/main/diwan.png', bg: '#FFFFFF', fg: '#840036',
      ind: 'Real Estate, Property Marketing & Luxury Property Consultancy',
      tag: 'A luxury real estate identity built on simplicity and refinement.',
      over: 'Al Diwan Estates is a real estate brand positioned around luxury, sophistication, modern architecture and premium property experiences, presenting high-end residential and commercial properties to clients who want quality, exclusivity and refined investment.',
      offers: ['Luxury villas, apartments and penthouses', 'Premium offices and showrooms', 'Residential sales and luxury rentals', 'Commercial leasing', 'Investment opportunities', 'Property marketing strategy'],
      concept: 'Luxury, exclusivity, contemporary elegance and timeless design. Unlike conventional real estate branding, the identity creates a sophisticated impression that reflects the quality of the properties it markets, through simplicity, carefully chosen typography and premium layouts.',
      obj: ['Establish a high-end luxury real estate identity', 'Communicate exclusivity, sophistication and trust', 'Create a modern, memorable visual identity', 'Appeal to premium buyers, investors and tenants', 'Work in both digital and traditional property marketing'],
      apps: ['Logo and corporate identity', 'Business cards and letterheads', 'Property listing sheets', 'Luxury property brochures', 'Social media property advertisements', 'Company profiles and presentations', 'Website and digital listings', 'Sales and investment proposals'],
      role: ['Developed the luxury branding direction', 'Explored modern, sophisticated logo concepts', 'Worked on premium typography and colour combinations', 'Designed layouts for luxury property marketing', 'Kept a consistent approach across corporate and promotional materials'],
      links: [['https://adnanakram1390-svg.github.io/aldiwan-solutions/', 'Visit the Al Diwan website']],
      pal: [['#840036', 'Burgundy', 3], ['#6D6D6D', 'Grey', 2], ['#F2F2F2', 'Silver', 2], ['#FFFFFF', 'White', 1]] },
    { id: 'bvtcs', name: 'BVTCS', no: '05', cats: ['corp'], img: 'https://raw.githubusercontent.com/aninocloud-svg/addi-portfolio/main/bvtcs.png', bg: '#F4F4F4', fg: '#2E3191',
      ind: 'Business Consultancy, PRO Services, Visa Services, Company Formation & Digital Solutions',
      tag: 'One corporate identity carrying four service divisions.',
      over: 'Bright Vision Trading, Contracting & Services is a multi-service business that simplifies business operations and administrative processes by putting essential services on one professional platform.',
      offers: ['PRO services and government transactions', 'Company formation and business setup', 'International visa services', 'Digital and creative solutions'],
      concept: 'Professionalism, trust, corporate reliability and international standards. The identity represents several divisions without making the company look limited to one service. Navy suggests trust and stability, silver sophistication and quality, white clarity.',
      obj: ['Establish a strong corporate identity', 'Create one visual language across service divisions', 'Communicate professionalism and credibility', 'Suit both local and international clients', 'Stay flexible as the business expands'],
      apps: ['Business cards and official letterheads', 'Quotations, invoices, receipts and forms', 'Company profiles and service proposals', 'Digital brochures', 'Social media posts and advertisements', 'Visa and company formation campaigns', 'Presentations, email signatures, document folders'],
      role: ['Developed corporate branding concepts and visual direction', 'Worked on colour combinations and brand consistency', 'Designed marketing and promotional materials', 'Created service-oriented layouts and advertising concepts', 'Communicated complex services through clear visuals', 'Designed corporate documents for consistency across operations'],
      links: [['https://www.bvtcs.com.qa', 'Visit bvtcs.com.qa'], ['https://aninocloud-svg.github.io/bright-vision/', 'Visit the new BVTCS website']],
      pal: [['#2E3191', 'Brand blue', 3], ['#7F7F7F', 'Silver', 2], ['#EAEAEA', 'Light grey', 2], ['#EDDCAE', 'Sand', 1]] },
    { id: 'flock', name: 'Flock', no: '06', cats: ['brand', 'digital'], art: 'flock', bg: '#0E2931', fg: '#8FD0CF',
      ind: 'Software Development, Workforce Management, GPS Tracking & CRM',
      tag: 'Connectivity and coordination for a B2B technology company.',
      over: 'Flock provides digital tools that help businesses manage their workforce, monitor operations, organise employee activity and improve customer relationships, bringing GPS tracking, data management and CRM into one connected environment for field teams, delivery staff and sales representatives.',
      offers: ['GPS tracking and location management', 'Workforce and staff management', 'Data management and analytics', 'Customer relationship management'],
      concept: 'Connectivity, coordination, intelligence, movement and technology: bringing people, operations and customer relationships together through one platform, simple and efficient but still corporate.',
      obj: ['Create a modern technology-oriented identity', 'Communicate connectivity and integrated solutions', 'Be recognisable across software and digital products', 'Work across web, mobile apps and corporate materials', 'Leave room for future software products and services'],
      apps: ['Corporate logo and identity', 'Software dashboard visual direction', 'Mobile application branding', 'Website and landing-page graphics', 'Corporate presentations', 'Social media designs', 'Proposals and product brochures'],
      role: ['Developed branding concepts around connectivity and technology', 'Worked on logo design and visual identity', 'Explored modern typography and colour combinations', 'Considered use across digital platforms', 'Built a professional identity for a B2B technology company'],
      pal: [['#0E2931', 'Midnight', 3], ['#124840', 'Forest', 2], ['#2B7574', 'Teal', 2], ['#E2E2E0', 'Mist', 1]] },
    { id: 'fit', name: 'Fit Journal', no: '07', cats: ['digital'], art: 'fit', bg: '#FFFFFF', fg: '#F28C28',
      ind: 'Health Technology, Fitness, Nutrition & Personal Wellness',
      tag: 'A fitness app designed around a continuous journey.',
      over: 'Fit Journal is a digital fitness and wellness app for monitoring, managing and improving a personal fitness journey. It works as a continuous record: it compares current performance with history and adapts recommendations as goals change, with room for doctors and nutritionists to adjust plans.',
      offers: ['Personal fitness tracking', 'Nutrition and meal planning', 'Exercise and workout recommendations', 'Historical data and progress analysis', 'Doctor and nutritionist integration'],
      concept: 'Progress, consistency, personal development, health and technology. Fitness is not a one-time achievement but a journey that needs monitoring, commitment and improvement, and the word Journal stands for recording and reviewing progress over time.',
      obj: ['Develop a modern identity for a fitness technology app', 'Communicate health, progress and personal development', 'Be easy to recognise across mobile platforms', 'Support a clean, intuitive digital experience', 'Keep branding consistent across app, website and marketing'],
      apps: ['App logo and visual identity', 'Mobile interface concepts', 'Dashboard and progress screens', 'Meal planning and nutrition screens', 'Workout tracking screens', 'Progress charts and data visualisation', 'App promotional graphics and landing page', 'Social media campaigns and presentations'],
      role: ['Worked on the visual identity and branding direction', 'Explored design concepts for fitness and personal progress', 'Presented complex fitness information in an understandable visual format', 'Considered the app’s user experience and interface presentation', 'Kept visual consistency across fitness, nutrition and progress features', 'Developed a design direction for a modern digital wellness product'],
      pal: [['#F28C28', 'Orange', 3], ['#1A8A8A', 'Teal', 2], ['#353935', 'Charcoal', 2], ['#FFFFFF', 'White', 1]] }
  ];

  var CATS = [['all', 'All projects'], ['brand', 'Brand identity'], ['corp', 'Corporate branding'], ['digital', 'Digital product']];
  var CAT_NAME = { brand: 'Brand identity', corp: 'Corporate branding', digital: 'Digital product' };

  var FACADE = {
    digital: ['Corporate websites and landing pages', 'Social media graphics and advertisements', 'Software and application interfaces', 'Digital brochures and presentations', 'Email signatures', 'Digital marketing campaigns', 'Online property listings', 'App promotional graphics'],
    physical: ['Business cards and letterheads', 'Signage, banners and posters', 'Football kits and training uniforms', 'Packaging and takeaway containers', 'Menus and food catalogues', 'Property listing sheets and brochures', 'Invoices, receipts and business forms', 'Document folders and stationery']
  };

  var SKILLS = ['Logo concepts', 'Corporate identities', 'Colour systems', 'Typography', 'Marketing materials', 'Business documentation', 'Brand guidelines', 'Social media design', 'Presentations and proposals', 'Packaging and labels', 'App interface concepts', 'Data visualisation', 'Landing pages', 'Property and product brochures'];

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lum(hex) {
    var h = hex.replace('#', ''); var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }
  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2000);
  }
  function copy(text, okMsg) {
    var done = function () { toast(okMsg); };
    var fail = function () { toast('Copy failed. Select the text instead: ' + text); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fail);
      else fail();
    } catch (e) { fail(); }
  }
  function artHTML(p, small) {
    if (p.art === 'flock') return '<div class="art-flock"><i></i><i></i><i></i><b>Flock</b></div>';
    if (p.art === 'fit') return '<div class="art-fit"><b>Fit Journal</b><span style="--w:82%;--c:#F28C28"></span><span style="--w:64%;--c:#1A8A8A"></span><span style="--w:46%;--c:#353935"></span></div>';
    return '<img src="' + p.img + '" alt="' + esc(p.name) + ' logo" loading="eager">';
  }

  /* ---------- progress, nav ---------- */
  var progress = $('#progress'), nav = $('#nav'), lastY = 0;
  function onScroll() {
    scrollY = window.scrollY || 0;
    var h = root.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    nav.classList.toggle('solid', scrollY > 30);
    var menuOpen = $('#menu').classList.contains('open');
    nav.classList.toggle('hide', !menuOpen && scrollY > 500 && scrollY > lastY + 4);
    if (scrollY < lastY - 4) nav.classList.remove('hide');
    lastY = scrollY;
    updateTimeline(); updateRail(); heroScroll();
  }
  var menuBtn = $('#menuBtn'), menu = $('#menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    doc.body.classList.toggle('lock', open);
  }
  menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- side rail ---------- */
  var railLinks = $$('#rail a');
  var railTargets = railLinks.map(function (a) { return doc.getElementById(a.getAttribute('href').slice(1)); });
  function updateRail() {
    var mid = window.innerHeight * 0.4, cur = 0;
    railTargets.forEach(function (el, i) { if (el && el.getBoundingClientRect().top < mid) cur = i; });
    railLinks.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
  }

  /* ---------- reveal ---------- */
  var rvEls = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          var t = e.target; setTimeout(function () { t.classList.add('done'); }, 1100 + (parseFloat(getComputedStyle(t).getPropertyValue('--d')) || 0) * 1000);
          io.unobserve(t);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rvEls.forEach(function (el) { io.observe(el); });
  } else { rvEls.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- counters ---------- */
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var b = e.target, end = +b.dataset.count, plain = b.dataset.plain, t0 = performance.now(), dur = reduce ? 1 : 1600;
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        b.textContent = plain ? v : v + (b.dataset.suffix || '');
        if (p < 1) requestAnimationFrame(step);
      })(t0);
      cio.unobserve(b);
    });
  }, { threshold: 0.6 }) : null;
  $$('[data-count]').forEach(function (b) { b.textContent = b.dataset.count; if (cio) { b.textContent = '0'; cio.observe(b); } });

  /* ---------- marquee ---------- */
  $$('.track').forEach(function (t) {
    var kids = $$('span', t); kids.forEach(function (k) { t.appendChild(k.cloneNode(true)); });
    $$('span', t).slice(kids.length).forEach(function (k) { k.setAttribute('aria-hidden', 'true'); });
  });

  /* ---------- particle network ---------- */
  (function () {
    var c = $('#net'); if (!c || !c.getContext) return;
    var ctx = c.getContext('2d'), w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), pts = [], N = 0, running = true;
    function size() {
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      N = Math.max(30, Math.min(110, Math.round(w * h / 15000)));
      while (pts.length < N) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .02, vy: (Math.random() - .5) * .02, r: Math.random() * 1.6 + .6, z: Math.random() * .8 + .2, o: Math.random() < .12 });
      pts.length = N;
    }
    size(); window.addEventListener('resize', size);
    var link = 130;
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      var sy = scrollY * 0.00035;
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!reduce) {
          var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 22500) { var d = Math.sqrt(d2) || 1, f = (150 - d) / 150; p.vx += dx / d * f * .004; p.vy += dy / d * f * .004; }
          p.vx *= .96; p.vy *= .96;
          p.x += p.vx + .002 * p.z; p.y += p.vy - sy * .8 * p.z;
        }
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], ax = p.x - q.x, ay = p.y - q.y, dd = ax * ax + ay * ay;
          if (dd < link * link) {
            var a = (1 - Math.sqrt(dd) / link) * .22;
            ctx.strokeStyle = (p.o || q.o) ? 'rgba(244,100,47,' + a + ')' : 'rgba(243,233,211,' + a * .8 + ')';
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        var md = (p.x - mouse.x) * (p.x - mouse.x) + (p.y - mouse.y) * (p.y - mouse.y);
        if (md < 24000 && mouse.x > -999) {
          ctx.strokeStyle = 'rgba(244,100,47,' + (1 - md / 24000) * .5 + ')'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = p.o ? 'rgba(244,100,47,.9)' : 'rgba(243,233,211,' + (.25 + p.z * .4) + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (p.o ? 1.5 : 1), 0, 6.283); ctx.fill();
      }
      if (!reduce) fx();
      requestAnimationFrame(frame);
    }
    /* shooting stars and exploding stars */
    var shooters = [], seeds = [], sparks = [], rings = [], nextShot = 120, nextSeed = 90, tick = 0;
    function fx() {
      tick++;
      if (tick > nextShot) {
        nextShot = tick + 280 + Math.random() * 360;
        var fromLeft = Math.random() < .5, ang = (fromLeft ? 1 : -1) * (.35 + Math.random() * .3) + (fromLeft ? 0 : Math.PI);
        shooters.push({ x: fromLeft ? Math.random() * w * .6 : w - Math.random() * w * .6, y: Math.random() * h * .45, a: ang, v: 28 + Math.random() * 10, life: 0, max: 24 + Math.random() * 12 });
      }
      if (tick > nextSeed) {
        nextSeed = tick + 200 + Math.random() * 300;
        seeds.push({ x: 40 + Math.random() * (w - 80), y: 40 + Math.random() * (h - 80), life: 0, max: 36 + Math.random() * 18 });
      }
      for (var i = shooters.length - 1; i >= 0; i--) {
        var s = shooters[i]; s.life++; s.x += Math.cos(s.a) * s.v; s.y += Math.sin(s.a) * s.v;
        var k = s.life / s.max, al = Math.sin(Math.min(1, k) * Math.PI), len = 240;
        var tx = s.x - Math.cos(s.a) * len, ty = s.y - Math.sin(s.a) * len;
        var g = ctx.createLinearGradient(s.x, s.y, tx, ty);
        g.addColorStop(0, 'rgba(255,255,255,' + al + ')'); g.addColorStop(1, 'rgba(244,100,47,0)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,' + al + ')'; ctx.beginPath(); ctx.arc(s.x, s.y, 1.8, 0, 6.283); ctx.fill();
        if (s.life > s.max) shooters.splice(i, 1);
      }
      for (var j = seeds.length - 1; j >= 0; j--) {
        var d = seeds[j]; d.life++;
        var tw = .4 + .6 * Math.abs(Math.sin(d.life * .12)), r = 1.4 + d.life / d.max * 2.6;
        ctx.fillStyle = 'rgba(255,240,220,' + tw + ')'; ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, 6.283); ctx.fill();
        ctx.strokeStyle = 'rgba(255,240,220,' + tw * .5 + ')'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(d.x - r * 3, d.y); ctx.lineTo(d.x + r * 3, d.y); ctx.moveTo(d.x, d.y - r * 3); ctx.lineTo(d.x, d.y + r * 3); ctx.stroke();
        if (d.life > d.max) {
          var cols = ['188,92,255', '57,255,120', '255,246,190'];
          for (var n = 0; n < 34; n++) { var aa = n / 34 * 6.283 + Math.random() * .3, sp = 1.6 + Math.random() * 3.4; sparks.push({ x: d.x, y: d.y, vx: Math.cos(aa) * sp, vy: Math.sin(aa) * sp, life: 0, max: 28 + Math.random() * 22, c: cols[n % 3] }); }
          rings.push({ x: d.x, y: d.y, life: 0, max: 22, c: cols[Math.floor(Math.random() * 3)] });
          seeds.splice(j, 1);
        }
      }
      for (var q = rings.length - 1; q >= 0; q--) {
        var rg = rings[q]; rg.life++; var rk = rg.life / rg.max;
        ctx.fillStyle = 'rgba(255,255,235,' + Math.max(0, .9 - rk * 2) + ')'; ctx.beginPath(); ctx.arc(rg.x, rg.y, 6 + rk * 10, 0, 6.283); ctx.fill();
        ctx.strokeStyle = 'rgba(' + rg.c + ',' + (1 - rk) * .8 + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(rg.x, rg.y, rk * 80, 0, 6.283); ctx.stroke();
        if (rg.life > rg.max) rings.splice(q, 1);
      }
      for (var m = sparks.length - 1; m >= 0; m--) {
        var p = sparks[m]; p.life++; p.x += p.vx; p.y += p.vy; p.vx *= .94; p.vy *= .94;
        var a2 = 1 - p.life / p.max;
        ctx.fillStyle = 'rgba(' + p.c + ',' + a2 + ')'; ctx.shadowColor = 'rgb(' + p.c + ')'; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.8 * a2 + .4, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
        if (p.life > p.max) sparks.splice(m, 1);
      }
    }
    doc.addEventListener('visibilitychange', function () { var vis = !doc.hidden; if (vis && !running) { running = true; frame(); } else if (!vis) running = false; });
    frame();
  })();

  /* ---------- pointer: cursor, hero parallax, magnetic, tilt ---------- */
  var cur = $('#cursor'), ring = $('#cursorRing'), cx = 0, cy = 0, rx = 0, ry = 0, hero = $('.hero'), tiles = $$('.tile[data-depth]'), ghost = $('#ghost'), blobs = $$('.blob');
  function heroScroll() {
    if (reduce || !ghost) return;
    var y = Math.min(scrollY, 900);
    ghost.style.transform = 'translate(-50%,calc(-50% + ' + (y * .18) + 'px))';
    blobs.forEach(function (b, i) { b.style.translate = '0 ' + (y * (i ? -.1 : .14)) + 'px'; });
  }
  window.addEventListener('pointermove', function (e) {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.nx = e.clientX / window.innerWidth - .5; mouse.ny = e.clientY / window.innerHeight - .5;
    if (fine) { doc.body.classList.add('has-cursor'); cx = e.clientX; cy = e.clientY; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; }
    if (!reduce && hero) tiles.forEach(function (t) { var d = +t.dataset.depth; t.style.translate = (mouse.nx * d) + 'px ' + (mouse.ny * d) + 'px'; });
  }, { passive: true });
  window.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
  doc.addEventListener('mouseleave', function () { mouse.x = mouse.y = -9999; });
  if (fine) {
    (function loop() { rx += (cx - rx) * .16; ry += (cy - ry) * .16; ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)'; requestAnimationFrame(loop); })();
    doc.addEventListener('pointerover', function (e) { if (e.target.closest && e.target.closest('a,button,.pcard,.sw')) ring.classList.add('big'); });
    doc.addEventListener('pointerout', function (e) { if (e.target.closest && e.target.closest('a,button,.pcard,.sw')) ring.classList.remove('big'); });
  }
  function bindMag(el) {
    if (!fine || reduce) return;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(); el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .28) + 'px,' + ((e.clientY - r.top - r.height / 2) * .35) + 'px)';
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  }
  $$('.mag').forEach(bindMag);
  function bindTilt(el) {
    if (!fine || reduce) return;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.setProperty('--ry', (x * 9) + 'deg'); el.style.setProperty('--rx', (-y * 9) + 'deg');
    });
    el.addEventListener('pointerleave', function () { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
  }
  $$('.tilt').forEach(bindTilt);

  /* ---------- facade toggle ---------- */
  var facadeList = $('#facadeList'), toggle = $('.toggle'), tabs = [$('#tabDigital'), $('#tabPhysical')];
  function setFacade(kind) {
    toggle.dataset.on = kind;
    tabs[0].classList.toggle('on', kind === 'digital'); tabs[1].classList.toggle('on', kind === 'physical');
    tabs[0].setAttribute('aria-selected', kind === 'digital'); tabs[1].setAttribute('aria-selected', kind === 'physical');
    $('#facade').setAttribute('aria-labelledby', kind === 'digital' ? 'tabDigital' : 'tabPhysical');
    facadeList.innerHTML = FACADE[kind].map(function (t, i) { return '<li style="--i:' + i + '">' + esc(t) + '</li>'; }).join('');
    $('#mockDigital').classList.toggle('on', kind === 'digital'); $('#mockPhysical').classList.toggle('on', kind === 'physical');
  }
  tabs[0].addEventListener('click', function () { setFacade('digital'); });
  tabs[1].addEventListener('click', function () { setFacade('physical'); });
  toggle.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var k = toggle.dataset.on === 'digital' ? 'physical' : 'digital'; setFacade(k); (k === 'digital' ? tabs[0] : tabs[1]).focus(); }
  });
  setFacade('digital');

  /* ---------- timeline ---------- */
  var tl = $('#timeline'), tlFill = $('#tlFill'), tlItems = $$('li', tl);
  function updateTimeline() {
    var r = tl.getBoundingClientRect(), vh = window.innerHeight, p = (vh * .6 - r.top) / r.height;
    p = Math.max(0, Math.min(1, p));
    tlFill.style.height = (p * 100) + '%';
    tlItems.forEach(function (li) { var lr = li.getBoundingClientRect(); li.classList.toggle('on', lr.top < vh * .62); });
  }

  /* ---------- work grid ---------- */
  var grid = $('#grid'), filtersEl = $('#filters'), activeCat = 'all';
  filtersEl.innerHTML = CATS.map(function (c, i) { return '<button type="button" data-cat="' + c[0] + '" class="' + (i ? '' : 'on') + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + c[1] + '</button>'; }).join('');
  function renderGrid() {
    var n = 0;
    grid.innerHTML = PROJECTS.map(function (p) {
      var show = activeCat === 'all' || p.cats.indexOf(activeCat) > -1;
      var i = show ? n++ : 0;
      var cats = p.cats.map(function (c) { return CAT_NAME[c]; }).join(' · ');
      return '<button type="button" class="pcard' + (show ? '' : ' out') + '" data-id="' + p.id + '" style="--i:' + i + '" aria-label="Open case study: ' + esc(p.name) + '">' +
        '<span class="cover" style="background:' + p.bg + ';color:' + p.fg + '"><span class="no">' + p.no + '</span>' + artHTML(p) + '</span>' +
        '<span class="pbody"><h3>' + esc(p.name) + '</h3><p>' + esc(cats) + '</p><p>' + esc(p.tag) + '</p><span class="go">Case study' + (p.links ? ' + live site' : '') + '</span></span></button>';
    }).join('');
    $$('.pcard', grid).forEach(bindTilt);
  }
  renderGrid();
  filtersEl.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    activeCat = b.dataset.cat;
    $$('button', filtersEl).forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    renderGrid();
  });
  grid.addEventListener('click', function (e) { var c = e.target.closest('.pcard'); if (c) openModal(c.dataset.id, c); });

  /* ---------- modal ---------- */
  var modal = $('#modal'), mBody = $('#mBody'), sheet = $('#sheetM'), lastFocus = null, curIdx = 0;
  function list(items) { return '<ul>' + items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; }
  function renderModal(i) {
    var p = PROJECTS[i]; curIdx = i;
    var prev = PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
    mBody.innerHTML =
      '<div class="m-cover" style="background:' + p.bg + ';color:' + p.fg + '">' + (p.art ? '<div class="art">' + artHTML(p) + '</div>' : artHTML(p).replace(' loading="eager"', '')) + '</div>' +
      '<div class="m-in">' +
      '<div class="m-head"><p>Case study ' + p.no + ' / 0' + PROJECTS.length + '</p><h2 id="mTitle">' + esc(p.name) + '</h2><div class="m-cats">' + p.cats.map(function (c) { return '<span>' + CAT_NAME[c] + '</span>'; }).join('') + '<span>' + esc(p.ind) + '</span></div></div>' +
      '<div class="m-sec"><h4>Overview</h4><p>' + esc(p.over) + '</p></div>' +
      '<div class="m-sec"><h4>What the business offers</h4><div class="m-offers">' + p.offers.map(function (o) { return '<span>' + esc(o) + '</span>'; }).join('') + '</div></div>' +
      '<div class="m-sec"><h4>Branding and design concept</h4><p>' + esc(p.concept) + '</p></div>' +
      '<div class="m-sec"><h4>Design objectives</h4>' + list(p.obj) + '</div>' +
      '<div class="m-sec"><h4>Applications</h4>' + list(p.apps) + '</div>' +
      '<div class="m-sec"><h4>My role as the designer</h4>' + list(p.role) + '</div>' +
      '<div class="m-sec"><h4>Colour palette (select to copy)</h4><div class="m-pal">' + p.pal.map(function (c) { return '<button type="button" data-hex="' + c[0] + '"><i style="background:' + c[0] + '"></i>' + c[1] + ' ' + c[0] + '</button>'; }).join('') + '</div></div>' +
      '<div class="m-nav"><button type="button" data-go="' + ((i + PROJECTS.length - 1) % PROJECTS.length) + '">← ' + esc(prev.name) + '</button>' +
      (p.links ? p.links.map(function (l) { return '<a href="' + l[0] + '" target="_blank" rel="noopener">' + esc(l[1]) + ' \u2197</a>'; }).join('') : '') +
      '<button type="button" data-go="' + ((i + 1) % PROJECTS.length) + '">' + esc(next.name) + ' →</button></div>' +
      '</div>';
    sheet.scrollTop = 0;
  }
  function openModal(id, from) {
    var i = PROJECTS.findIndex(function (p) { return p.id === id; });
    lastFocus = from || doc.activeElement;
    renderModal(i); modal.hidden = false; doc.body.classList.add('lock');
    $('#mClose').focus();
  }
  function closeModal() { modal.hidden = true; doc.body.classList.remove('lock'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) return closeModal();
    var g = e.target.closest('[data-go]'); if (g) return renderModal(+g.dataset.go);
    var h = e.target.closest('[data-hex]'); if (h) copy(h.dataset.hex, 'Copied ' + h.dataset.hex);
  });
  doc.addEventListener('keydown', function (e) {
    if (modal.hidden) { if (e.key === 'Escape') setMenu(false); return; }
    if (e.key === 'Escape') return closeModal();
    if (e.key === 'ArrowRight') return renderModal((curIdx + 1) % PROJECTS.length);
    if (e.key === 'ArrowLeft') return renderModal((curIdx + PROJECTS.length - 1) % PROJECTS.length);
    if (e.key === 'Tab') {
      var f = $$('button,a[href]', modal).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- palettes ---------- */
  var pal = $('#palettes');
  pal.innerHTML = PROJECTS.map(function (p) {
    return '<div class="pal rv"><div><h3>' + esc(p.name) + '</h3><small>' + p.pal.map(function (c) { return c[0]; }).join(' · ') + '</small></div>' +
      '<div class="strip" role="group" aria-label="' + esc(p.name) + ' colours">' + p.pal.map(function (c, k) {
        return '<button type="button" class="sw" data-hex="' + c[0] + '" style="--g:' + c[2] + ';--k:' + k + ';background:' + c[0] + ';color:' + (lum(c[0]) > .55 ? '#111' : '#fff') + '" aria-label="Copy ' + c[1] + ' ' + c[0] + '"><span>' + c[1] + '</span></button>';
      }).join('') + '</div></div>';
  }).join('');
  $$('.pal', pal).forEach(function (el) { if ('IntersectionObserver' in window) io.observe(el); else el.classList.add('in'); });
  pal.addEventListener('click', function (e) { var s = e.target.closest('.sw'); if (s) copy(s.dataset.hex, 'Copied ' + s.dataset.hex); });

  /* ---------- skills ---------- */
  var sk = $('#skillChips');
  sk.innerHTML = SKILLS.map(function (s, i) { return '<li class="rv" style="--d:' + (i * .04) + 's">' + esc(s) + '</li>'; }).join('');
  $$('li', sk).forEach(function (el) { if ('IntersectionObserver' in window) io.observe(el); else el.classList.add('in'); });

  /* ---------- contact ---------- */
  $('#copyMail').addEventListener('click', function () { copy($('#mailText').textContent.trim(), 'Email copied'); });

  /* ---------- go ---------- */
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
