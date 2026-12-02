const projects = [
{name:"EduSphere School Portal",description:"A school management workspace for student records, attendance, results, fees, announcements and timetables.",category:"Education",icon:"ES",url:"https://edusphere-school-portal-63wkls.v2.appdeploy.ai/"},
{name:"GTCI Student Management",description:"A student records portal with registration, searchable profiles, promotion tools and data export.",category:"Education",icon:"GT",url:"https://gtci-student-management-portal-r0eq63.v2.appdeploy.ai/"},
{name:"InstaFinder",description:"A simple public Instagram account finder that creates profile links and searches public web results.",category:"Utility",icon:"IF",url:"https://instafinder-flhv33.v2.appdeploy.ai/"},
{name:"PocketTune",description:"A local music player with persistent songs, custom playlists, album-art tiles and audio controls.",category:"Creative",icon:"PT",url:"https://pockettune-local-music-player-mj2lfr.v2.appdeploy.ai/"},
{name:"Happilee Luxury Wears",description:"A fashion storefront with a protected admin area for managing the shopping experience.",category:"Commerce",icon:"HL",url:"https://happilee-luxury-wears-atspo2.v2.appdeploy.ai/"},
{name:"Gen Z Chat",description:"A real-time messaging experience with profiles, private chats, statuses, media sharing and stickers.",category:"Social",icon:"GZ",url:"https://pulsechat-8ol72b.v2.appdeploy.ai/"},
{name:"Volt & Co. Gadgets",description:"A responsive gadget store with product discovery, filters, product details and a cart experience.",category:"Commerce",icon:"VC",url:"https://volt-co-gadgets-kk5o73.v2.appdeploy.ai/"},
{name:"Pinboard",description:"A Pinterest-inspired discovery app with a masonry feed, search, collections and create-pin flow.",category:"Creative",icon:"PB",url:"https://pinboard-pinterest-clone-s6xell.v2.appdeploy.ai/"},
{name:"SchoolHub Management",description:"An administration dashboard for student records, attendance, classes, fees and school updates.",category:"Education",icon:"SH",url:"https://schoolhub-management-vk5cn1.v2.appdeploy.ai/"},
{name:"Calculator",description:"A clean, responsive everyday calculator with keyboard support, percentages, backspace and essential arithmetic.",category:"Utility",icon:"CAL",url:"/calculator/"},
{name:"PIXORA STUDIO",description:"A responsive photo editor with adjustments, creative filters, effects, crop tools, text, stickers, drawing, layers and project auto-save.",category:"Creative",icon:"PX",url:"https://pixora-studio-eight.vercel.app/"}
];
const categories=["All",...new Set(projects.map(p=>p.category))];
const grid=document.querySelector("#project-grid"),filters=document.querySelector("#filters"),searchInput=document.querySelector("#project-search"),count=document.querySelector("#project-count"),emptyState=document.querySelector("#empty-state");
let activeCategory="All",searchTerm="";
function renderFilters(){filters.innerHTML=categories.map(c=>`<button class="filter-button ${c===activeCategory?"active":""}" type="button" data-category="${c}" aria-pressed="${c===activeCategory}">${c}</button>`).join("")}
function renderProjects(){
const matches=projects.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.description} ${p.category}`.toLowerCase().includes(searchTerm)));
grid.innerHTML=matches.map(p=>`<article class="project-card"><div class="card-top"><div class="project-icon" aria-hidden="true">${p.icon}</div><span class="status">Live</span></div><h3>${p.name}</h3><p>${p.description}</p><div class="card-bottom"><span class="category">${p.category}</span><a class="text-link" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${p.name} live project">Visit project ↗</a></div></article>`).join("");
count.textContent=`${String(matches.length).padStart(2,"0")} project${matches.length===1?"":"s"}`;emptyState.style.display=matches.length?"none":"block";
}
filters.addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;renderFilters();renderProjects()});
searchInput.addEventListener("input",()=>{searchTerm=searchInput.value.trim().toLowerCase();renderProjects()});
document.querySelector("#year").textContent=new Date().getFullYear();renderFilters();renderProjects();