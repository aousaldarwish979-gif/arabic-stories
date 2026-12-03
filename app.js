const stories = [
  {
    id: 1, title: "حكاية القمر الصغير", category: "خيال", readTime: "٥ دقائق", symbol: "ق",
    colors: ["#879d91", "#4f6f62"],
    excerpt: "قمرٌ تعلّم أن الضياء الحقيقي يبدأ من داخلنا.",
    text: ["كان القمر الصغير يعلّق كل ليلة في السماء ويسأل النجوم: كيف تستطيعون أن تلمعوا رغم بعد المسافات؟ قالت له النجوم: لأننا نؤمن بالنور الذي فينا، ولأننا لا نخاف السواد المحيط بنا.", "وفي ليلة عاصفة، اختفى القمر خلف غيوم كثيفة، وظنّ أنه لم يعد موجودًا. لكنه فتح عينيه ليرى زهرةً صغيرة تحت المطر، فذكّرته نورها أن الدوام لا يعادل الجمال.", "عاد القمر للسماء، لا ليُضيء وحده، بل ليُذكّر كل قلب مشتت أن النور رحلة، وأن البحث عنه هو الخطوة الأولى."]
  },
  {
    id: 2, title: "بستان الأسرار", category: "مغامرات", readTime: "٦ دقائق", symbol: "ب",
    colors: ["#c39a67", "#80684e"],
    excerpt: "بابٌ قديم يقود ليلى إلى حديقة لا تظهر إلا عند الفجر.",
    text: ["وجدت ليلى بابًا خشبيًا خلف دار جدتها، وعلى سطحه رسم شجرة تنمو نحو القمر. كانت الدار هادئة، والنافذة ترسم خطًا ذهبيًا على الأرض.", "دفعته برفق، فظهر أمامها بستان لا نهاية له. كانت الأشجار تتحدث، لا بالكلام، بل بالألوان والظلال والروايات القديمة التي يحملها كل ورق.", "عادت ليلى كل صباح، وجلبت مع كلماتها زرعًا جديدًا من الشجاعة والأمل. وعندما كبرت، علمت أن أفضل الأسرار هي التي تنبت حين نشاركها."]
  },
  {
    id: 3, title: "نافذة البحر", category: "عائلي", readTime: "٤ دقائق", symbol: "ن",
    colors: ["#809aaa", "#4e6b78"],
    excerpt: "سمير يستمتع بآخر لقاءٍ مع جدّه قبل رحيل الصيف.",
    text: ["كان بيت الجد يطل على البحر، وكان سمير ينتظر الأمواج في كل صباح كأنها رسائل قادمة من مكان بعيد. كان الجد يضع فنجان الشاي بجواره ويحكي له عن الأيام التي كان فيها البحر طريقًا لا يقاس بالكيلومترات.", "سأل سمير الجد يومًا: هل يتحول البحر؟ ابتسم الجد وقال: يتغير سطحه، أما عمقه فيبقى يحمّل ما مر به من سفن وأسماء وأحلام.", "بعد سنوات، رسم سمير نافذةً على جدار بيته، وفيها بحرٌ لا ينتهي، ودفاترٌ مليئة بحكايات الجد. وهكذا بقي اللقاء، حتى بعد أن غادرت الأمواج الشاطئ."]
  },
  {
    id: 4, title: "رسالة إلى الصباح", category: "معاني", readTime: "٣ دقائق", symbol: "ر",
    colors: ["#b8a678", "#8c7a50"],
    excerpt: "جربت مريم أن تبدأ يومها برسالة جديدة لنفسها.",
    text: ["كتبت مريم في ورقة: صباح اليوم مختلف، لأنني سأختاره بنفسي. كانت الحياة من حولها سريعة، والطلبات كثيرة، فبدأت تفقد لحظاتها الصغيرة.", "قررت أن تقضي كل صباح عشر دقائق قرب النافذة، دون هاتف ودون أخبار. في تلك الدقائق بدأت تسمع صوت العصافير، وتلاحظ نور الشمس يتسلل بلطف.", "لم تتغير الحياة فجأة، لكن مريم تعلمت أن الخير لا يأتي دائمًا بصوت مرتفع؛ أحيانًا يطرق الباب بصمت ويترك الضوء في يدك."]
  },
  {
    id: 5, title: "مدينة الحروف", category: "خيال", readTime: "٧ دقائق", symbol: "م",
    colors: ["#b48273", "#74584f"],
    excerpt: "في المدينة، تنتظم الحروف لتشكّل أحلام الناس.",
    text: ["كانت مدينة الحروف مبنية من كلمات معلّقة في الهواء. كل من أراد حلمًا جديدًا كان يطلب من الحرف الأول أن يبحث له عن نهاية مناسبة.", "وصلها الولد سالم بعبارة قصيرة: أريد أن أكون شجاعًا. ضحكت الحروف وتفرقت في الأزقة، فجمعها طفل صغير في جملة واحدة قادته إلى مغامرة لم يتوقعها.", "في نهاية الطريق فهم أن الشجاعة ليست غياب الخوف، بل القدرة على اختيار الطريق رغم وجوده."]
  },
  {
    id: 6, title: "الدرب الذي يضيء", category: "مغامرات", readTime: "٥ دقائق", symbol: "د",
    colors: ["#95a06e", "#65704a"],
    excerpt: "توقف نور في قريةٍ بلا طُرق، فوجد الدرب في قلوب أهلها.",
    text: ["وصلت نور إلى قرية نائية مع المطر، ولا توجد علامة تدل إلى البيت الذي كانت تبحث عنه. لكنّ امرأةً عجوزًا سألتها عن اسم صاحبه، فنورف ضوءًا تحت العباءة.", "انطلق الجيران يحملون المشاعل، ويخلدون اسم الرجل كأنهم ينسجون دربًا من الذكريات. ساروا ليلةً كاملة حتى وصلوا إلى باب جدتها، ورأى الجميع أن الطريق الحقيقي يصنعه من يسعون معًا.", "عندما بدأ الفجر، عرفت نور أن الدليل الذي نبحث عنه قد يحمل وجهًا من وجوه القرب."]
  }
];

const grid = document.getElementById("storiesGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");
const homeView = document.getElementById("homeView");
const readerView = document.getElementById("readerView");
let activeCategory = "الكل";
let favorites = JSON.parse(localStorage.getItem("favoriteStories") || "[]");
let currentStory = null;
let fontSize = 24;

const categories = ["الكل", "خيال", "مغامرات", "عائلي", "معاني"];

function renderCategories() {
  categoryList.innerHTML = categories.map(category => `<button class="category-chip ${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`).join("");
}

function renderStories(list = stories) {
  const count = list.length;
  document.getElementById("storyCount").textContent = `${count} قصة`;
  if (!count) {
    grid.innerHTML = '<div class="empty">لا توجد قصص تطابق بحثك</div>';
    return;
  }
  grid.innerHTML = list.map(story => `
    <article class="story-card">
      <div class="card-cover" style="--cover-a:${story.colors[0]};--cover-b:${story.colors[1]}">
        <span class="cover-symbol">${story.symbol}</span>
      </div>
      <div class="card-body">
        <div class="card-meta"><span>${story.category}</span><span>${story.readTime}</span></div>
        <h3>${story.title}</h3>
        <p>${story.excerpt}</p>
        <button class="card-action" data-story="${story.id}">اقرأ القصة ←</button>
      </div>
    </article>
  `).join("");
}

function filterStories() {
  const query = searchInput.value.trim().toLowerCase();
  let list = stories;
  if (activeCategory !== "الكل") list = list.filter(story => story.category === activeCategory);
  if (query) list = list.filter(story => (story.title + " " + story.excerpt + " " + story.category).toLowerCase().includes(query));
  renderStories(list);
}

categoryList.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  filterStories();
});

searchInput.addEventListener("input", filterStories);
document.querySelector(".search-toggle").addEventListener("click", () => searchInput.focus());

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-story]");
  if (button) openStory(Number(button.dataset.story));
});

function openStory(id) {
  currentStory = stories.find(story => story.id === id);
  if (!currentStory) return;
  document.getElementById("readerCategory").textContent = currentStory.category;
  document.getElementById("readerTime").textContent = currentStory.readTime;
  document.getElementById("readerTitle").textContent = currentStory.title;
  document.getElementById("readerExcerpt").textContent = currentStory.excerpt;
  document.getElementById("storyText").innerHTML = currentStory.text.map(paragraph => `<p>${paragraph}</p>`).join("");
  updateFavoriteButton();
  homeView.hidden = true;
  readerView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("backBtn").addEventListener("click", () => {
  readerView.hidden = true;
  homeView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateFavoriteButton() {
  const button = document.getElementById("readerFavorite");
  const saved = favorites.includes(currentStory.id);
  button.textContent = saved ? "♥" : "♡";
  button.classList.toggle("saved", saved);
}

document.getElementById("readerFavorite").addEventListener("click", () => {
  if (!currentStory) return;
  const index = favorites.indexOf(currentStory.id);
  if (index >= 0) favorites.splice(index, 1); else favorites.push(currentStory.id);
  localStorage.setItem("favoriteStories", JSON.stringify(favorites));
  updateFavoriteButton();
  showToast(index >= 0 ? "تمت الإزالة من المفضلة" : "أضيفت إلى المفضلة");
  if (document.querySelector(".nav-link.active")?.dataset.view === "favorites") renderFavorites();
});

document.getElementById("fontUp").addEventListener("click", () => setFontSize(fontSize + 2));
document.getElementById("fontDown").addEventListener("click", () => setFontSize(fontSize - 2));
function setFontSize(size) {
  fontSize = Math.max(18, Math.min(34, size));
  document.getElementById("storyText").style.fontSize = `${fontSize}px`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function renderFavorites() {
  document.getElementById("sectionTitle").textContent = "قصصك المفضلة";
  renderStories(stories.filter(story => favorites.includes(story.id)));
}

document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
  readerView.hidden = true;
  homeView.hidden = false;
  if (link.dataset.view === "favorites") renderFavorites();
  else {
    document.getElementById("sectionTitle").textContent = "قصص مختارة لك";
    filterStories();
  }
}));

renderCategories();
renderStories();
