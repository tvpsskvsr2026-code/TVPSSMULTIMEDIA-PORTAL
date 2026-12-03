/* ==========================================================
   TVPSS MULTIMEDIA KVSR — KANDUNGAN WEBSITE
   EDIT KANDUNGAN DI DALAM FAIL INI SAHAJA.
   1) Team: nama, jawatan dan gambar ahli.
   2) Projects: projek portfolio.
   3) Gallery: foto/video untuk galeri.
   4) News: berita dan pengumuman.
   Letakkan gambar dalam folder assets/ dan gunakan contoh: assets/nama-gambar.jpg
   ========================================================== */

const TEAM = [
  { name: "PN NOOR EFNIE ADEELYANA BINTI AWALUDIN", role: "Penyelaras TVPSSMULTIMEDIAKVSR", roleEn: "TVPSSMULTIMEDIAKVSR Coordinator", image: "image1.jpg", initials: "NE" },
  { name: "MUHAMMAD IRFAN DANIEL BIN MOHD ISA", role: "Ketua TVPSSMULTIMEDIA", roleEn: "Head of TVPSSMULTIMEDIA", image: "image2.jpg", initials: "MI" },
  { name: "MUHAMMAD SUFYAN BIN MUHAMMAD SYAHRAN", role: "Penyunting Video", roleEn: "Video Editor", image: "image3.jpg", initials: "MS" },
  { name: "NURQASEH BATRISYIA BINTI ARDHI", role: "Wartawan", roleEn: "Reporter", image: "image4.jpg", initials: "NB" },
  { name: "NUR ARIANNA DANIA BINTI AHMAD KHAIRI", role: "Jurugambar", roleEn: "Photographer", image: "image5.jpg", initials: "NA" },
  { name: "MUHAMMAD HAZIQ BIN MOHAMED NOR KHAIRI", role: "Jurugambar", roleEn: "Photographer", image: "image6.jpg", initials: "MH" },
  { name: "AQIL FIQRI BIN FAIZAL", role: "Wartawan", roleEn: "Reporter", image: "image7.jpg", initials: "AF" },
  { name: "BAKHTIAR HAKIMULLAH BIN BAKHTIAR SAMSUL KAMAL ARIFIN", role: "Wartawan", roleEn: "Reporter", image: "image8.jpg", initials: "BH" },
  { name: "AIN’NURJASMIN BINTI MUHAMAD KHIR", role: "JuruVideo", roleEn: "Videographer", image: "image9.jpg", initials: "AJ" },
  { name: "ABDUL AZIM SHAH BIN ABD AZIZ", role: "Jurugambar", roleEn: "Photographer", image: "image10.jpg", initials: "AA" }
];

// Setiap objek PROJECTS boleh menggunakan:
// image: "assets/poster.jpg"       -> gambar paparan kad (nisbah 3:4)
// video: "assets/video.mp4"        -> video MP4 tempatan / pautan video
// videoLink: "https://..."         -> pautan video luaran
// imageLink: "https://..."         -> pautan album/folder gambar
// Isi video/videoLink dan imageLink serentak untuk memaparkan kedua-dua pautan.
const PROJECTS = [
  { title: "Hari Pendaftaran Pelajar Baharu Kohort 2026", category: "Video", year: "2026", description: "Dokumentasi hari pendaftaran pelajar baharu Kolej Vokasional Slim River.", image: "", label: "NEW BEGINNINGS", video: "video1.mp4", featured: true },
  { title: "Orientasi Pelajar Baharu 2026", category: "Video", year: "2026", description: "Sorotan aktiviti dan pengalaman minggu orientasi pelajar baharu.", image: "", label: "WELCOME TO KVSR" },
  { title: "KVSR Fun Run 2026", category: "Video", year: "2026", description: "Rakaman suasana, penyertaan dan detik menarik program larian.", image: "", label: "MOVE TOGETHER" },
  { title: "Majlis Khatam Al-Quran", category: "Video", year: "2026", description: "Liputan aktiviti penghayatan dan pengisian sepanjang Ramadan.", image: "", label: "RAMADAN MOMENTS" },
  { title: "Terjah Ramadan", category: "Video", year: "2026", description: "Kandungan video khas sepanjang program Ramadan.", image: "", label: "SPECIAL COVERAGE" },
  { title: "Khatam Al-Quran 1447H", category: "Fotografi", year: "2026", description: "Dokumentasi majlis khatam Al-Quran.", image: "", label: "A MEANINGFUL DAY" },
  { title: "Majlis Sambutan Hari Raya Aidilfitri", category: "Fotografi", year: "2025", description: "Sorotan program dan aktiviti warga kolej.", image: "", label: "COMMUNITY IN MOTION" },
  { title: "Majlis Sambutan Hari Guru", category: "Reka Bentuk", year: "2026", description: "Koleksi bahan visual dan reka bentuk grafik TVPSS.", image: "", label: "DESIGN COLLECTION" }
];

const GALLERY = [
  // { title: "KVSR Fun Run", type: "image", src: "assets/fun-run-01.jpg" },
  // { title: "Sorotan Program", type: "video", src: "https://www.youtube.com/embed/VIDEO_ID" }
];

// ICON TVPSSMULTIMEDIA - Karya Ahli TVPSSMULTIMEDIAKVSR
const ICONS = [
 { title: "Digital Content Creator Competition", src: "icon1.jpg"},
 { title: "Inovation Rovation Competition", src: "icon2.jpg"},
 { title: "Pertandingan Forum Remaja (Tempat ke - 5)", src: "icon3.jpg"},
 { title: "Best Technical Duo", src: "icon4.jpg"},
 { title: "The Icon Leader", src: "icon5.jpg"},
 { title: "Duta Kecil TVET (Mantan TVPSSMULTIMEDIA 2025)", src: "icon6.jpg"},
];

// MEMORY ALBUM — imej disyorkan bersaiz 3240 × 1350 px (nisbah 12:5).
const MEMORY_ALBUM = [
  { title: "Lawatan Penanda Aras KV JUASSEH", src: "memory-penanda aras.jpg" },
  { title: "Majlis Lambaian Kasih", src: "memory-majlislambaiankasih.jpg" },
  { title: "Majlis Sanjungan Budi", src: "memory-majlisanjunganbudi.jpg" },
  { title: "Scrabble Competition", src: "memory-scrabblecompetition.jpg" },
  { title: "Latihan Kebakaran", src: "memory-latihankebakaran.jpg" },
  { title: "Hari Sukan Negara", src: "memory-harisukannegara.jpg" },
];

const NEWS = [
  { date: "DIKEMAS KINI", title: "Selamat datang ke laman rasmi TVPSS MULTIMEDIA KVSR", description: "Terokai portfolio, dokumentasi program, galeri media dan perkembangan aktiviti pasukan TVPSS MULTIMEDIA KVSR." }
];

const translations = {
  ms: {navAbout:"Tentang",navTeam:"Pasukan",navWork:"Portfolio",navGallery:"Galeri",navNews:"Berita",navContact:"Hubungi",heroEyebrow:"PASUKAN MEDIA KREATIF • KOLEJ VOKASIONAL SLIM RIVER",heroTitle:'Setiap cerita<br>ada <em>visualnya.</em>',heroDesc:"Merakam detik, mencipta kandungan dan menyampaikan cerita komuniti KVSR melalui kreativiti multimedia.",exploreWork:"Terokai karya",discoverUs:"Kenali kami",aboutOverline:"MENGHUBUNGKAN CERITA & VISUAL",aboutTitle:'Di sebalik setiap<br><em>cerita yang hebat.</em>',aboutP1:"TVPSS MULTIMEDIA KVSR merupakan pasukan media Kolej Vokasional Slim River yang memberi tumpuan kepada penghasilan kandungan visual, dokumentasi program dan penyampaian maklumat melalui media digital.",aboutP2:"Kami menggabungkan idea, kemahiran teknikal dan kerja berpasukan untuk merakam pengalaman serta menghasilkan karya yang bermakna.",meetTeam:"Kenali pasukan kami ↗",value1:"Kreativiti",value1d:"Meneroka idea dan pendekatan visual yang segar.",value2:"Kolaborasi",value2d:"Bekerjasama untuk menghasilkan kandungan berkualiti.",value3:"Profesionalisme",value3d:"Mengutamakan disiplin, ketelitian dan tanggungjawab.",teamOverline:"ORANG DI SEBALIK LENSA",teamTitle:'Kenali <em>pasukan.</em>',teamDesc:"Setiap ahli memainkan peranan penting dalam perjalanan kreatif TVPSS MULTIMEDIA KVSR.",teamNote:"* Kemas kini nama, jawatan dan gambar ahli melalui data pasukan dalam fail script.js.",workOverline:"HASIL KREATIVITI KAMI",workTitle:'Karya <em>pilihan.</em>',workDesc:"Dokumentasi, produksi dan kandungan kreatif yang merakam perjalanan komuniti KVSR.",galleryOverline:"MOMEN DALAM LENSA",galleryTitle:'Galeri <em>media.</em>',galleryDesc:"Koleksi foto dan video daripada aktiviti serta program yang dirakam.",newsOverline:"CERITA & PERKEMBANGAN",newsTitle:'Info <em>terkini.</em>',newsDesc:"Ikuti berita, pengumuman dan perkembangan daripada pasukan TVPSS.",contactOverline:"ADA CERITA UNTUK DIKONGSI?",contactTitle:'Jom cipta<br><em>sesuatu bersama.</em>',contactDesc:"Hubungi pasukan TVPSS MULTIMEDIA KVSR untuk pertanyaan, kolaborasi atau liputan media.",footerLine:"Cerita kami, kreativiti kami."},
  en: {navAbout:"About",navTeam:"Our Team",navWork:"Portfolio",navGallery:"Gallery",navNews:"News",navContact:"Contact",heroEyebrow:"CREATIVE MEDIA TEAM • SLIM RIVER VOCATIONAL COLLEGE",heroTitle:'Every story<br>has its <em>visual.</em>',heroDesc:"Capturing moments, creating content and sharing the KVSR community story through multimedia creativity.",exploreWork:"Explore our work",discoverUs:"Discover us",aboutOverline:"CONNECTING STORIES & VISUALS",aboutTitle:'Behind every<br><em>great story.</em>',aboutP1:"TVPSS MULTIMEDIA KVSR is the media team of Slim River Vocational College, focusing on visual content production, event documentation and digital communication.",aboutP2:"We combine ideas, technical skills and teamwork to capture experiences and create meaningful work.",meetTeam:"Meet our team ↗",value1:"Creativity",value1d:"Exploring fresh ideas and visual approaches.",value2:"Collaboration",value2d:"Working together to create quality content.",value3:"Professionalism",value3d:"Upholding discipline, precision and responsibility.",teamOverline:"THE PEOPLE BEHIND THE LENS",teamTitle:'Meet the <em>team.</em>',teamDesc:"Every member plays an important role in the creative journey of TVPSS MULTIMEDIA KVSR.",teamNote:"* Update team names, roles and photos in the team data inside script.js.",workOverline:"OUR CREATIVE OUTPUT",workTitle:'Selected <em>work.</em>',workDesc:"Documentation, production and creative content capturing the KVSR community journey.",galleryOverline:"MOMENTS THROUGH OUR LENS",galleryTitle:'Media <em>gallery.</em>',galleryDesc:"A collection of photos and videos from our activities and events.",newsOverline:"STORIES & UPDATES",newsTitle:'Latest <em>updates.</em>',newsDesc:"Follow the latest news, announcements and updates from the TVPSS team.",contactOverline:"HAVE A STORY TO SHARE?",contactTitle:"Let's create<br><em>together.</em>",contactDesc:"Contact TVPSS MULTIMEDIA KVSR for enquiries, collaborations or media coverage.",footerLine:"Our stories, our creativity."}
};

const $ = (id) => document.getElementById(id);
const safe = (value="") => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let activeFilter = "all";
let currentLanguage = "ms";

function renderTeam(){
  $("teamGrid").innerHTML = TEAM.map(member => `<article class="team-card"><div class="team-photo">${member.image ? `<img src="${safe(member.image)}" alt="${safe(member.name)}" loading="lazy">` : safe(member.initials || member.name.slice(0,2))}</div><h3>${safe(member.name)}</h3><p>${safe(currentLanguage === "en" ? member.roleEn : member.role)}</p></article>`).join("");
}

function renderProjects() {
  const query = ($("siteSearch").value || "").toLowerCase().trim();
  const list = PROJECTS.filter(p =>
    (activeFilter === "all" || p.category === activeFilter) &&
    `${p.title} ${p.description} ${p.category} ${p.year}`.toLowerCase().includes(query)
  );
  $("portfolioGrid").innerHTML = list.map((p, i) => {
    const hasLocalVideo = !!p.video && !/^https?:\/\//i.test(p.video);
    return `
      <article class="project-card">
        <div class="project-cover">
          ${hasLocalVideo ? `<video class="project-preview" src="${safe(p.video)}" ${p.image ? `poster="${safe(p.image)}"` : ""} muted autoplay loop playsinline preload="metadata" aria-label="Pratonton ${safe(p.title)}"></video>` :
            (p.image ? `<img src="${safe(p.image)}" alt="${safe(p.title)}" loading="lazy">` : `<div class="project-preview-placeholder"><span>✦</span><small>ADD PROJECT IMAGE</small></div>`)}
          <span class="cover-index">${String(i + 1).padStart(2, "0")} / ${safe((p.category || "KARYA").toUpperCase())}</span>
          <span class="cover-word">${safe(p.label || p.title)}</span>
        </div>
        <div class="project-info">
          <div class="project-meta"><span>${safe((p.category || "").toUpperCase())}</span><span>${safe(p.year || "")}</span></div>
          <h3>${safe(p.title)}</h3><p>${safe(p.description || "")}</p>
          ${(p.video || p.videoLink || p.imageLink) ? `<div class="project-actions">
            ${p.video ? (hasLocalVideo ? `<button class="project-btn" type="button" data-project-video="${safe(p.video)}" data-project-title="${safe(p.title)}">▶ Tonton Video</button>` : `<a class="project-btn" href="${safe(p.video)}" target="_blank" rel="noopener noreferrer">▶ Tonton Video</a>`) : ""}
            ${p.videoLink ? `<a class="project-btn" href="${safe(p.videoLink)}" target="_blank" rel="noopener noreferrer">↗ Pautan Video</a>` : ""}
            ${p.imageLink ? `<a class="project-btn" href="${safe(p.imageLink)}" target="_blank" rel="noopener noreferrer">▧ Lihat Gambar</a>` : ""}
          </div>` : ""}
        </div>
      </article>`;
  }).join("");
  $("noProjects").classList.toggle("hidden", list.length > 0);
}

function renderCollections() {
  const render = (items, id, className, ratioClass) => {
    const target = $(id);
    if (!target) return;
    target.innerHTML = items.length ? items.map((item, index) => `
      <article class="collection-card ${className}">
        <div class="collection-media ${ratioClass}">
          ${item.src ? `<img src="${safe(item.src)}" alt="${safe(item.title || "TVPSS multimedia")}" loading="lazy">` : `<div class="collection-empty">ADD IMAGE<br><small>${String(index + 1).padStart(2,"0")}</small></div>`}
        </div>
        <div class="collection-caption"><h3>${safe(item.title || "Untitled")}</h3>
          ${item.description ? `<p>${safe(item.description)}</p>` : ""}
          ${item.link ? `<a href="${safe(item.link)}" target="_blank" rel="noopener noreferrer">Buka pautan ↗</a>` : ""}
        </div>
      </article>`).join("") :
      `<div class="collection-empty-state">Koleksi akan dipaparkan di sini.<br><small>Tambah item melalui senarai ${id === "iconGrid" ? "ICONS" : "MEMORY_ALBUM"} dalam script.js.</small></div>`;
  };
  render(ICONS, "iconGrid", "icon-card", "icon-media");
  render(MEMORY_ALBUM, "memoryGrid", "memory-card", "memory-media");
}

function renderGallery(){
  if(!GALLERY.length){$("galleryGrid").innerHTML = `<div class="gallery-placeholder">Tambah foto atau video<br>di dalam senarai GALLERY pada script.js</div><div class="gallery-placeholder">MEDIA / PHOTO</div><div class="gallery-placeholder">MEDIA / VIDEO</div><div class="gallery-placeholder">KVSR MOMENTS</div>`;return;}
  $("galleryGrid").innerHTML = GALLERY.map(item => item.type === "video" ? `<a class="gallery-item" href="${safe(item.src)}" target="_blank" rel="noopener"><span>▶ ${safe(item.title)}</span></a>` : `<div class="gallery-item" data-image="${safe(item.src)}"><img src="${safe(item.src)}" alt="${safe(item.title)}" loading="lazy"><span>${safe(item.title)}</span></div>`).join("");
}
function renderNews(){
  $("newsList").innerHTML = NEWS.map(item => `<article class="news-item"><span class="news-date">${safe(item.date)}</span><div><h3>${safe(item.title)}</h3><p>${safe(item.description)}</p></div><span class="news-arrow">↗</span></article>`).join("");
}
function setLanguage(lang){
  currentLanguage = lang;
  document.documentElement.lang = lang === "ms" ? "ms" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key];});
  $("langToggle").textContent = lang === "ms" ? "EN" : "BM";
}

// Mobile navigation
$("menuToggle").addEventListener("click",()=>{const open=$("mainNav").classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll("#mainNav a").forEach(link=>link.addEventListener("click",()=>{$("mainNav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");}));
$("langToggle").addEventListener("click",()=>setLanguage(currentLanguage === "ms" ? "en" : "ms"));
$("siteSearch").addEventListener("input",renderProjects);
$("projectFilters").addEventListener("click",e=>{const btn=e.target.closest("[data-filter]");if(!btn)return;activeFilter=btn.dataset.filter;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));renderProjects();});

// Gallery lightbox
$("galleryGrid").addEventListener("click",e=>{const item=e.target.closest("[data-image]");if(!item)return;$("lightboxImage").src=item.dataset.image;$("lightbox").classList.remove("hidden");});
function closeLightbox(){$("lightbox").classList.add("hidden");$("lightboxImage").src="";}
$("lightboxClose").addEventListener("click",closeLightbox);
$("lightbox").addEventListener("click",e=>{if(e.target === $("lightbox"))closeLightbox();});
document.addEventListener("keydown",e=>{if(e.key === "Escape")closeLightbox();});

// Back-to-top and footer year
window.addEventListener("scroll",()=>$("toTop").classList.toggle("show",window.scrollY>500));
$("toTop").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
$("year").textContent = new Date().getFullYear();




// Pemain video untuk bahagian Karya Pilihan
function playProjectVideo(src, title) {
  const modal = $("projectVideoModal");
  const player = $("projectVideoPlayer");
  if (!modal || !player) return;

  $("projectVideoTitle").textContent = title || "Video Karya";
  player.src = src;
  modal.classList.remove("hidden");
  const playAttempt = player.play();
  if (playAttempt && typeof playAttempt.catch === "function") {
    playAttempt.catch(() => {
      // Pengguna boleh tekan butang play jika autoplay disekat oleh pelayar.
    });
  }
}

function closeProjectVideo() {
  const modal = $("projectVideoModal");
  const player = $("projectVideoPlayer");
  if (!modal || !player) return;

  player.pause();
  player.removeAttribute("src");
  player.load();
  modal.classList.add("hidden");
}

// Klik butang video, butang tutup atau kawasan luar pemain
$("portfolioGrid").addEventListener("click", (event) => {
  const videoButton = event.target.closest("[data-project-video]");
  if (videoButton) {
    playProjectVideo(
      videoButton.dataset.projectVideo,
      videoButton.dataset.projectTitle
    );
  }
});

$("projectVideoClose").addEventListener("click", closeProjectVideo);
$("projectVideoModal").addEventListener("click", (event) => {
  if (event.target === $("projectVideoModal")) closeProjectVideo();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProjectVideo();
});


renderTeam();renderProjects();renderGallery();renderCollections();renderNews();


/* PARALLAX EFFECT */
const heroArt = document.querySelector(".hero-art");
const heroNoise = document.querySelector(".hero-noise");

window.addEventListener("scroll", () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scrollPosition = window.scrollY;

    if (heroArt && scrollPosition < 700) {
        heroArt.style.transform =
            `translateY(${scrollPosition * 0.25}px)`;
    }

    if (heroNoise && scrollPosition < 700) {
        heroNoise.style.transform =
            `translateY(${scrollPosition * 0.12}px)`;
    }
}, { passive: true });


/* SCROLL REVEAL ANIMATION */
const revealElements = document.querySelectorAll(
    ".section, .team-card, .project-card, .gallery-item, .news-item"
);

revealElements.forEach(element => {
    element.classList.add("scroll-reveal");
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

