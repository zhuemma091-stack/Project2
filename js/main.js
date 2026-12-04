

const themeBtn = document.querySelector('#themeBtn');

themeBtn.addEventListener('click', function () {
  const root = document.documentElement;
  const isLight = root.getAttribute('data-bs-theme') === 'light';

  if (isLight) {
    root.setAttribute('data-bs-theme', 'dark');
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute('aria-pressed', true)

  } else {
    root.setAttribute('data-bs-theme', 'light');
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute('aria-pressed', false)
  }


})



function cardHTML(t) {
  return `
    <section class="card" style="max-width: 320px">
    <img src="${t.url}" class="card-img-top" alt="Image was loading...">
    <div class="card-body">
      <h4 class="card-title">${t.title}</h4>
      <p class="card-text">${t.desc}</p>
      <button type="button" class="btn-solid theme-secondary mt-auto save-btn"
                    data-id="${t.id}" aria-pressed="false">Save</button>
    </div>
  </section>`;
}



const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");


const savedIds = [];
const savedCount = document.querySelector("#savedCount");

tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");
  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);

  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }
  savedCount.textContent = savedIds.length;
});




let activeCategory = "All";
let query = "";
const count = document.querySelector("#count");

function renderTours(list) {
  if (list.length === 0) {
    tourList.innerHTML = "<p>No items match your search.</p>";
  } else {
    tourList.innerHTML = list.map(cardHTML).join("");
  }
  count.textContent = `Showing ${list.length} of ${items.length} items`;
}

function update() {
  const shown = items.filter(t =>
    (activeCategory === "All" || t.category === activeCategory) &&
    (t.title.toLowerCase().includes(query) || t.desc.toLowerCase().includes(query))
  );
  renderTours(shown);
}

update();


document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    document.querySelectorAll(".filter-btn").forEach(b => {
      const isActive = b === btn;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-pressed", isActive);
    });
    update();
  });
});

const searchBox = document.querySelector("#searchBox");
searchBox.addEventListener("input", event => {
  query = event.target.value.toLowerCase();
  update();
});


