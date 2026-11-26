const PROJECTS = [
  {
    num:"01", title:"ExploreX",
    image:"images/Explore X.png",
    video:"dkSdYskvEuM",
    label:"AI Travel Web App",
    desc:"An AI-powered travel platform for hotel guests featuring an interactive 3D globe, personalised AI itineraries, live weather, and trip booking management.",
    tech:["HTML","CSS","JavaScript","Three.js","Node.js","Express.js","MongoDB","Stripe","OpenWeather API","Figma"],
    details:"ExploreX is a full stack travel web application built to improve the experience of tourists staying in hotels. Travellers can discover real destinations, take guided virtual tours, check live weather, book experiences, and meet other travellers on the platform. It was designed and built by a team of five within the 14 weeks of the Creative Incubator module. I worked as the front-end developer and turned the high fidelity Figma designs into a fully functional interface connected to the Node.js and MongoDB back end. The final product has 16 HTML pages and around 3600 lines of vanilla JavaScript across 11 modules. I also wrote a reusable SDK module that wraps every API call, which handles tokens, authorisation headers, and error handling for all other pages.",
    features:["Interactive 3D globe built with Three.js, using bump and specular maps, mouse rotation, and smooth camera movement to the selected country","AI recommendations and country details shown in a side panel when a country is clicked","Places page with search, category filters, sorting by distance, and geolocation","Trip and booking management with date conflict checking and a cancellation confirmation modal","AI day itinerary planner with Unsplash photos, gated behind the Max subscription plan","Live weather forecasts from the OpenWeather API","Stripe checkout, a points rewards system, live chat, and a favourites list"]
  },
  {
    num:"02", title:"Ru'yah",
    image:"images/Ruyah.png",
    video:"nJkQiAmMKXc",
    label:"E-Commerce Website",
    desc:"A premium e-commerce platform for men's jewelry featuring a dark-mode luxury interface, secure payments, and an admin dashboard.",
    tech:["HTML","CSS","JavaScript","Node.js","Express.js","MongoDB","Stripe","Passport.js","Three.js"],
    details:"Ru'yah is a digital-first premium e-commerce platform focused on high-quality jewelry for men. The brand targets modern visionary men aged 25–45 who value minimalism combined with industrial strength. The platform features a dark-mode interface with gold accents to evoke exclusivity and silent luxury. The homepage uses WebGL fluid animations built with Three.js and custom GLSL shaders to create an immersive visual entry point. The backend is powered by Node.js with Express.js and MongoDB via Mongoose, supporting full product management, a persistent shopping cart, and secure checkout through Stripe integration. Authentication is handled via Passport.js with both local email/password login and Google OAuth 2.0. An admin dashboard provides role-based access for managing inventory, orders, and customer profiles with full CRUD operations. File uploads for product images are managed through Multer.",
    features:["WebGL fluid gradient animations using Three.js and custom GLSL shaders","Secure authentication with Passport.js (local + Google OAuth 2.0)","Stripe payment integration with server-side price calculation","Admin dashboard with role-based access control (RBAC)","Persistent shopping cart synced with user database","Responsive mobile-first design with hamburger navigation","Password hashing with bcryptjs and session management via connect-mongo"]
  },
  {
    num:"03", title:"AutoValuate",
    image:"images/AutoValuate.png",
    video:"U6AsQDsnx9k",
    label:"Machine Learning Model",
    desc:"A machine learning system that classifies vehicle size, predicts market price, and estimates fuel efficiency using ensemble methods.",
    tech:["Python","Scikit-learn","Pandas","Gradio","Random Forest"],
    details:"AutoValuate is a comprehensive machine learning system built to classify and predict vehicles based on a dataset of 11,914 automobile records. The system uses ensemble learning methods to make three key predictions: vehicle size category (Compact, Midsize, Large), market price (MSRP), and highway fuel efficiency (MPG). The pipeline uses a cascading approach where the predicted vehicle size feeds into the price prediction model, and both predicted size and price feed into the MPG estimation. Random Forest algorithms consistently outperformed other models including Logistic Regression and Decision Trees, achieving 85–90% classification accuracy for vehicle size and R² scores above 0.85 for price prediction. The project features an interactive web-based interface built with Gradio for real-time predictions based on user-defined vehicle characteristics.",
    features:["Cascading prediction pipeline: size → price → fuel efficiency","Random Forest achieving 85–90% accuracy for vehicle size classification","Price prediction with R² > 0.85 and MAE ~$3,500","Interactive Gradio web interface for real-time predictions","Comprehensive data preprocessing with median/mode imputation and StandardScaler","Feature importance analysis showing Engine HP, Cylinders, and Year as top predictors"]
  },
  {
    num:"04", title:"FitCheck",
    image:"images/fitcheck.png",
    video:"wMJ7NLvpFvE",
    label:"Mobile App",
    desc:"A fashion shopping app designed in Figma and built in Android Studio with a modern UI, favorites system, and multi-user support.",
    tech:["Java","Android Studio","Figma","XML","DataStore"],
    details:"FitCheck is a fashion shopping app designed for people who love staying on top of the latest trends but don't have the time to spend hours at the mall. Built with the slogan \"Wear Your Confidence,\" the app lets users browse clothes, sneakers, and accessories from various brands all in one place. The app was first designed in Figma and then developed in Android Studio. It features a modern layout with a bottom navigation bar providing access to four main pages: Home, Search, Favorites, and Profile. The Home page displays promotional cards and horizontally scrollable Trending and Recommended sections. The navigation system uses Android's Navigation Component with fragments for smooth transitions and reduced memory usage. The favorites system provides real-time updates across all screens, and user data is efficiently managed using DataStore with JSON formatting to support multiple user accounts.",
    features:["Designed in Figma with a modern, visually appealing interface","Bottom navigation with Home, Search, Favorites, and Profile pages","Real-time favorites system with instant cross-screen updates","Multi-user support with individual favorite collections via DataStore","Android Navigation Component with fragment-based smooth transitions","Horizontally scrollable Trending and Recommended product sections"]
  },
  {
    num:"05", title:"Mapify",
    image:"images/mapify.png",
    video:"FqbRL3pGPMk",
    label:"Web App",
    desc:"A travel discovery web application with secure authentication, interactive destination browsing, and responsive multi-device design.",
    tech:["HTML","CSS","JavaScript","Node.js","Express.js","MongoDB","JWT"],
    details:"Mapify is a dynamic travel-related web application designed to inspire and support users in discovering new travel destinations. The platform features secure user authentication using JWT tokens and bcrypt.js for password hashing, with real-time input validation on the frontend. The full-stack application is built with Node.js and Express.js on the backend, with MongoDB for storing user accounts thanks to its flexible schema design. The frontend uses a mobile-first approach with CSS media queries for responsive design across desktops, tablets, and smartphones. The homepage showcases popular destinations in a visually attractive CSS grid layout. The navigation system dynamically adjusts based on authentication state, showing different options for logged-in and guest users. Development involved extensive peer testing and iterative improvements including collapsible mobile menus, hover feedback, lazy-loaded images, and accessibility enhancements like alt text and improved color contrast.",
    features:["Secure JWT-based authentication with bcrypt.js password hashing","Mobile-first responsive design with CSS media queries","Dynamic navigation that adapts based on user authentication state","MongoDB backend with flexible schema for user account management","Lazy-loaded images and optimized file sizes for fast performance","Peer-tested accessibility improvements including alt text and color contrast"]
  },
  {
    num:"06", title:"Sling Smash",
    image:"images/sling smash.png",
    video:"4dGb6D4PQzs",
    label:"Game",
    desc:"A 2D physics-based puzzle game built in Unity featuring slingshot mechanics, trajectory prediction, and explosive chain reactions.",
    tech:["Unity","C#"],
    details:"Sling Smash is an engaging 2D physics-based puzzle game where players use a slingshot mechanism to strategically demolish structures and defeat enemies. Built in Unity, the game features realistic physics simulations using Rigidbody2D and SpringJoint2D components. A trajectory prediction system calculates the projected path in real time based on gravity, launch angle, and initial velocity, displaying it as dynamic dots as the player adjusts their aim. The game includes explosive barrels that create satisfying chain reactions using Unity's OverlapCircleAll method, applying forces relative to distance for realistic impact. The game went through extensive playtesting with peers and instructors, leading to refinements in trajectory visibility, difficulty balancing, and pacing between character launches. Performance optimization was achieved through an object-pooling system for trajectory dots and particles.",
    features:["Slingshot mechanics with SpringJoint2D for authentic elastic physics","Real-time trajectory prediction system with dynamic visual dots","Explosive barrel chain reactions using OverlapCircleAll detection","Smooth camera controls with dynamic zoom for key moments","Object-pooling system for optimized runtime performance","Iterative level design refined through peer playtesting and feedback"]
  },
  {
    num:"07", title:"CineVault",
    image:"images/CineVault.png",
    video:"WLE3sydiXF8",
    label:"Desktop App",
    desc:"A movie database desktop application built with Python and Tkinter, powered by the TMDB API with search, trending, and favorites features.",
    tech:["Python","Tkinter","ttkbootstrap","TMDB API"],
    details:"CineVault is a Python desktop application that leverages the TMDB API to provide a comprehensive movie exploration experience. Built with Tkinter and styled with ttkbootstrap for a modern GUI, the app features three main tabs: Search, Trending, and Favorites. Users can search for movies by title, year, and genre, view daily or weekly trending movies, and save favorites to a personalized list that persists across sessions. The application displays rich movie posters and detailed descriptions in a polished interface. Multi-threading is used for API calls to keep the GUI responsive, and error handling provides clear feedback for invalid inputs. The app was developed through a structured process including planning, wireframing, UML diagrams, development, and extensive testing across various screen sizes.",
    features:["Movie search with filters for title, year, and genre","Daily and weekly trending movies from TMDB API","Persistent favorites system with poster thumbnails","Modern GUI styled with ttkbootstrap","Multi-threaded API calls for responsive user experience","Detailed movie views with posters and comprehensive information"]
  },
  {
    num:"08", title:"A Journey through Nature",
    image:"images/A Journey through Nature.png",
    video:"ZfVqn8BdG24",
    label:"Game",
    desc:"A 2D pixelated narrative adventure game built in Bitsy, featuring interactive storytelling with multiple characters and environments.",
    tech:["Bitsy"],
    details:"A Journey through Nature is a small yet captivating narrative adventure game created using Bitsy, a tool known for its simplicity and ability to create 2D pixelated games that are interactive and immersive. The production process began with writing an engaging, interactive story, followed by designing each character and environment room by room. Working within Bitsy's limited color palette per room was a significant creative challenge, but the constraints led to a charming and cohesive visual style. The final product is a simple yet captivating experience where players encounter different challenges and characters that keep them entertained throughout the journey. The game demonstrates how creative storytelling and thoughtful design can create an engaging experience even within the constraints of a minimalist game engine.",
    features:["Interactive narrative with branching story paths","Hand-designed pixel art characters created within Bitsy","Multiple themed environment rooms with limited color palettes","Engaging challenges and character interactions throughout","Built entirely in Bitsy's minimalist 2D game engine","Creative storytelling that maximizes simplicity for immersion"]
  }
];

window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('exit');
    setTimeout(() => {
      document.getElementById('loader').style.display = 'none';
      const main = document.getElementById('main');
      main.style.display = 'block';
      initHero();
      initReveal();
    }, 600);
  }, 1600);
});

const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

function attachCursorHover() {
  document.querySelectorAll('a, button, [role="button"], .hoverable').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
}
const cursorObserver = new MutationObserver(attachCursorHover);
cursorObserver.observe(document.body, { childList: true, subtree: true });
attachCursorHover();

window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 50);
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('open');
}

function initHero() {
  const l1text = "Creative";
  const l2text = "Developer";
  document.getElementById('hero-line1').innerHTML = l1text.split('').map((c,i) =>
    `<span class="letter-animate" style="animation-delay:${i*0.04+0.5}s">${c==' '?'&nbsp;':c}</span>`
  ).join('');
  document.getElementById('hero-line2').innerHTML = l2text.split('').map((c,i) =>
    `<span class="letter-animate" style="animation-delay:${(i+8)*0.04+0.5}s">${c==' '?'&nbsp;':c}</span>`
  ).join('');

  const roles = ["Full-Stack Developer","App Developer","Game Developer"];
  let ri=0, ci=0, deleting=false;
  const tw = document.getElementById('typewriter');
  function type() {
    const cur = roles[ri];
    if (!deleting && ci===cur.length) { setTimeout(()=>{ deleting=true; type(); }, 1500); return; }
    if (deleting && ci===0) { deleting=false; ri=(ri+1)%roles.length; type(); return; }
    ci += deleting ? -1 : 1;
    tw.textContent = roles[ri].substring(0,ci);
    setTimeout(type, deleting?40:80);
  }
  type();

  initSmoke();
}

function initSmoke() {
  const canvas = document.getElementById('smoke-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, mouse = {x:0, y:0};
  const particles = [];
  const NUM = 120;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  document.getElementById('hero').addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  function rand(a, b) { return a + Math.random() * (b - a); }

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = rand(0, W);
      this.y = init ? rand(0, H) : H + rand(50, 150);
      this.vx = rand(-0.3, 0.3);
      this.vy = rand(-0.6, -1.4);
      this.life = 0;
      this.maxLife = rand(160, 320);
      this.size = rand(120, 340);
      this.colorIdx = Math.random() < 0.5 ? 0 : 1;
    }
    update() {
      this.life++;
      this.x += this.vx + (mouse.x / W - 0.5) * 0.15;
      this.y += this.vy;
      this.vx += rand(-0.02, 0.02);
      if (this.life > this.maxLife) this.reset(false);
    }
    draw() {
      const p = this.life / this.maxLife;
      const alpha = p < 0.2 ? p/0.2 * 0.07 : p > 0.8 ? (1-p)/0.2 * 0.07 : 0.07;
      const r = this.size * (0.5 + p * 0.5);
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r);
      if (this.colorIdx === 0) {
        grad.addColorStop(0, `hsla(264,100%,59%,${alpha})`);
        grad.addColorStop(1, `hsla(264,100%,59%,0)`);
      } else {
        grad.addColorStop(0, `hsla(190,100%,50%,${alpha})`);
        grad.addColorStop(1, `hsla(190,100%,50%,0)`);
      }
      ctx.beginPath();
      ctx.fillStyle = grad;
      ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < NUM; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}

function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, {threshold: 0.1});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) { e.target.classList.add('animated'); barObserver.unobserve(e.target); }
    });
  }, {threshold: 0.3});
  document.querySelectorAll('.skill-bars').forEach(el => barObserver.observe(el));
}

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => openModal(parseInt(card.dataset.project)));
});

function openModal(idx) {
  const p = PROJECTS[idx];
  const imgEl = document.getElementById('modal-img');
  imgEl.src = document.querySelector(`[data-project="${idx}"] .project-img`).src;
  imgEl.alt = p.title;
  document.getElementById('modal-num').textContent = p.num;
  document.getElementById('modal-label').textContent = p.label;
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-desc').textContent = p.desc;
  document.getElementById('modal-about').textContent = p.details;
  document.getElementById('modal-tags').innerHTML = p.tech.map(t=>`<span class="modal-tag">${t}</span>`).join('');
  document.getElementById('modal-features').innerHTML = p.features.map(f=>`<li>${f}</li>`).join('');
  
  document.getElementById('modal-video').innerHTML = p.video
    ? `<iframe class="modal-video-frame" src="https://www.youtube.com/embed/${p.video}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
    : `<div class="video-placeholder"><svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg><p>Project video coming soon</p></div>`;
  let actions = '';
  if(p.liveUrl) actions += `<a href="${p.liveUrl}" target="_blank" class="btn-primary hoverable"><svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6m0 0v6m0-6L10 14"/></svg> Live Demo</a>`;
  if(p.githubUrl) actions += `<a href="${p.githubUrl}" target="_blank" class="btn-outline hoverable"><svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H7M17 7v10"/></svg> Source Code</a>`;
  document.getElementById('modal-actions').innerHTML = actions;
  document.getElementById('modal-backdrop').classList.add('open');
  document.body.classList.add('modal-open');
  attachCursorHover();
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
  document.body.classList.remove('modal-open');
  
  const videoContainer = document.getElementById('modal-video');
  if (videoContainer) videoContainer.innerHTML = '';
}

document.getElementById('modal-backdrop').addEventListener('click', closeModal);
document.getElementById('modal-box').addEventListener('click', e => e.stopPropagation());
document.addEventListener('keydown', e => { if(e.key==='Escape') closeModal(); });