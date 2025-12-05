function savePhrase(id){
const s = JSON.parse(localStorage.getItem('savedPhrases')||'[]'); if(!s.includes(id)){ s.push(id); localStorage.setItem('savedPhrases', JSON.stringify(s)); alert('Saved'); }
}


// Render categories on dashboard
function renderDashboardCategories(){
const cats = Array.from(new Set(TAMIL_DATA.map(x=>x.category)));
const el = document.getElementById('categories'); if(!el) return;
el.innerHTML='';
cats.forEach(c=>{
const d = document.createElement('div'); d.className='neo cat-card';
d.innerHTML = `<h4>${c}</h4><p>${TAMIL_DATA.filter(x=>x.category===c).length} phrases</p><div><a class='btn' href='learn.html?cat=${encodeURIComponent(c)}' onclick="localStorage.setItem('selectedCat', decodeURIComponent('${encodeURIComponent(c)}'))">Open</a></div>`;
el.appendChild(d);
});
}


// fill dashboard stats
function fillStats(){
document.getElementById('xp').textContent = localStorage.getItem('xp')||0;
document.getElementById('streak').textContent = localStorage.getItem('streak')||0;
document.getElementById('lessonsDone').textContent = localStorage.getItem('lessonsDone')||0;
document.getElementById('cardsMastered').textContent = 0;
}


// On page load
// On page load
if (document.readyState !== 'loading') initApp(); else document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
	renderDashboardCategories();
	fillStats();

	// Render 10-day preview if lessons are already loaded, otherwise wait
	const td = document.getElementById('tenDay');
	if (!td) return;

	function renderTenDay() {
		if (!window.__LESSONS) return false;
		td.innerHTML = Object.keys(window.__LESSONS).map(k => `
			<div class='lesson-mini neo'>
				<strong>${k}</strong>
				<div>${window.__LESSONS[k].join(', ')}</div>
			</div>`).join('');
		return true;
	}

	if (!renderTenDay()) {
		// Poll briefly until lessons load (fetch is async)
		const t = setInterval(() => {
			if (renderTenDay()) clearInterval(t);
		}, 200);
		// Stop polling after 5 seconds to avoid infinite loop
		setTimeout(() => clearInterval(t), 5000);
	}
}