// بيانات المينيو (روابط ثابتة للصور من الإنترنت)
const menuItems = [
    { id: 1, category: 'starters', name: "حمص بالطحينة", desc: "مقبلات تقليدية بطعم أصيل", price: 50, img: "https://shoutabkhin.wassfat.com/wp-content/uploads/2020/08/%D8%AD%D9%85%D8%B5-%D8%A8%D8%A7%D9%84%D8%B7%D8%AD%D9%8A%D9%86%D8%A9-%D9%85%D8%B9-%D9%84%D8%AD%D9%85%D8%A9-%D8%B4%D9%88-%D8%B7%D8%A7%D8%A8%D8%AE%D9%8A%D9%86-%D8%A7%D9%84%D9%8A%D9%88%D9%85.jpg" },
    { id: 2, category: 'starters', name: "مطبق بالجبنة", desc: "مقبلات محشوة بالجبن الذائب", price: 65, img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80" },
    { id: 3, category: 'mains', name: "بيتزا مارغريتا", desc: "صلصة طماطم، جبنة موزاريلا وأعشاب", price: 110, img: "https://food.masahtwa3i.org/wp-content/uploads/2023/07/%D8%B7%D8%B1%D9%8A%D9%82%D8%A9-%D8%B9%D9%85%D9%84-%D8%A8%D9%8A%D8%AA%D8%B2%D8%A7-%D9%85%D8%A7%D8%B1%D8%AC%D8%B1%D9%8A%D8%AA%D8%A7.jpg" },
    { id: 4, category: 'mains', name: "مكرونة بالكريمة والدجاج", desc: "كريمة، جبن ودجاج", price: 120, img: "https://www.justfood.tv/big/pasta2.gif" },
    { id: 5, category: 'desserts', name: "كنافة بالقشطة", desc: "كنافة ساخنة مع قشطة وفستق", price: 70, img: "https://kitchen.sayidaty.net/uploads/small/46/460631a884f126b2d66155b0b20e3a72_w750_h500.jpg" },
    { id: 6, category: 'drinks', name: "عصير مانجو طبيعي", desc: "عصير طازج 100%", price: 40, img: "https://media.gemini.media/img/large/2021/5/31/2021_5_31_17_15_6_805.jpg" }
];

const specials = [
    { id: 's1', name: "برغر خاص المطعم", desc: "لحم مختار، صوص خاص، بطاطس جانبية", price: 150, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" },
    { id: 's2', name: "باستا سي فوود", desc: "مأكولات بحرية مع معكرونة فاخرة", price: 180, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" }
];

const reviews = [
    { name: "أحمد", comment: "تجربة ممتازة، الأكل لذيذ والخدمة سريعة", stars: 5 },
    { name: "منى", comment: "أجواء راقية والأسعار مناسبة", stars: 4 },
    { name: "سعيد", comment: "المكان مرتب ونظيف، أنصح بالتجربة", stars: 5 }
];

// عناصر DOM
const menuContainer = document.getElementById('menuItems');
const specialsContainer = document.getElementById('specialItems');
const reviewsContainer = document.getElementById('reviewsList');
const resForm = document.getElementById('reservationForm');
const resMsg = document.getElementById('resMsg');
const contactForm = document.getElementById('contactForm');
const contactMsg = document.getElementById('contactMsg');

// عرض المينيو
function renderMenu(items) {
    menuContainer.innerHTML = '';
    items.forEach(it => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
        <img src="${it.img}" alt="${it.name}" onerror="this.src='https://via.placeholder.com/400x300?text=Food'">
        <h3>${it.name}</h3>
        <p>${it.desc}</p>
        <div class="menu-meta">
          <div class="price">${it.price} جنيه</div>
          <button class="btn add-order" data-id="${it.id}">اطلب الآن</button>
        </div>
      `;
        menuContainer.appendChild(card);
    });
}

// فلترة المينيو
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.cat;
        if (cat === 'all') renderMenu(menuItems);
        else renderMenu(menuItems.filter(i => i.category === cat));
    });
});

// عرض العروض
function renderSpecials() {
    specialsContainer.innerHTML = '';
    specials.forEach(s => {
        const el = document.createElement('div');
        el.className = 'special-item';
        el.innerHTML = `
        <img src="${s.img}" alt="${s.name}" onerror="this.src='https://via.placeholder.com/220x140?text=Special'">
        <div>
          <h3>${s.name}</h3>
          <p class="muted">${s.desc}</p>
          <div class="menu-meta"><strong class="price">${s.price} جنيه</strong> <button class="btn add-order" data-id="${s.id}">اطلب الآن</button></div>
        </div>
      `;
        specialsContainer.appendChild(el);
    });
}

// عرض التقييمات
function renderReviews() {
    reviewsContainer.innerHTML = '';
    reviews.forEach(r => {
        const div = document.createElement('div');
        div.className = 'review';
        div.innerHTML = `<h4>${r.name}</h4><p>${r.comment}</p><div class="review-stars">${'★'.repeat(r.stars)}</div>`;
        reviewsContainer.appendChild(div);
    });
}

// زر "اطلب الآن" - رسالة تجريبية
document.addEventListener('click', (e) => {
    if (e.target.matches('.add-order')) {
        const id = e.target.dataset.id;
        const item = menuItems.find(m => m.id == id) || specials.find(s => s.id == id);
        if (item) alert(`تم إضافة "${item.name}" إلى طلبك (عرض تجريبي).`);
    }
});

// نموذج الحجز
resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = new FormData(resForm);
    resMsg.textContent = `شكرًا ${form.get('name')}، تم استلام طلب الحجز ليوم ${form.get('date')} الساعة ${form.get('time')}. سنتواصل عبر ${form.get('phone')}.`;
    resForm.reset();
    window.scrollTo({ top: document.getElementById('qr').offsetTop, behavior: 'smooth' });
});

// نموذج التواصل
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = new FormData(contactForm);
    contactMsg.textContent = `شكراً ${form.get('name')}, تم استلام رسالتك وسنرد على ${form.get('email')}.`;
    contactForm.reset();
});

// توليد QR Code (يستخدم window.location.href)
const qrcode = new QRCode(document.getElementById('qrcode'), {
    text: window.location.href,
    width: 160,
    height: 160
});

// تهيئة
function init() {
    renderMenu(menuItems);
    renderSpecials();
    renderReviews();
    document.getElementById('year').textContent = new Date().getFullYear();
}
init();