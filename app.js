const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzFOh9BAuw3qhMCtwa1FB0haz0tQmNzJrmrVZljzfWz-9JVfgs9lGwp_43XPBToxgVtSg/exec";

const WILAYAS = [
  { code: "01", name: "01 - أدرار (Adrar)", home: 1200, desk: 600 },
  { code: "02", name: "02 - الشلف (Chlef)", home: 700, desk: 400 },
  { code: "03", name: "03 - الأغواط (Laghouat)", home: 950, desk: 500 },
  { code: "04", name: "04 - أم البواقي (Oum El Bouaghi)", home: 900, desk: 500 },
  { code: "05", name: "05 - باتنة (Batna)", home: 900, desk: 450 },
  { code: "06", name: "06 - بجاية (Béjaïa)", home: 850, desk: 450 },
  { code: "07", name: "07 - بسكرة (Biskra)", home: 950, desk: 500 },
  { code: "08", name: "08 - بشار (Béchar)", home: 950, desk: 500 },
  { code: "09", name: "09 - البليدة (Blida)", home: 700, desk: 400 },
  { code: "10", name: "10 - البويرة (Bouira)", home: 800, desk: 400 },
  { code: "11", name: "11 - تمنراست (Tamanrasset)", home: 1200, desk: 600 },
  { code: "12", name: "12 - تبسة (Tébessa)", home: 950, desk: 500 },
  { code: "13", name: "13 - تلمسان (Tlemcen)", home: 600, desk: 400 },
  { code: "14", name: "14 - تيارت (Tiaret)", home: 700, desk: 400 },
  { code: "15", name: "15 - تيزي وزو (Tizi Ouzou)", home: 750, desk: 450 },
  { code: "16", name: "16 - الجزائر (Alger)", home: 700, desk: 400 },
  { code: "17", name: "17 - الجلفة (Djelfa)", home: 900, desk: 450 },
  { code: "18", name: "18 - جيجل (Jijel)", home: 900, desk: 450 },
  { code: "19", name: "19 - سطيف (Sétif)", home: 850, desk: 450 },
  { code: "20", name: "20 - سعيدة (Saïda)", home: 600, desk: 400 },
  { code: "21", name: "21 - سكيكدة (Skikda)", home: 900, desk: 500 },
  { code: "22", name: "22 - سيدي بلعباس (Sidi Bel Abbès)", home: 400, desk: 300 },
  { code: "23", name: "23 - عنابة (Annaba)", home: 850, desk: 450 },
  { code: "24", name: "24 - قالمة (Guelma)", home: 950, desk: 450 },
  { code: "25", name: "25 - قسنطينة (Constantine)", home: 850, desk: 450 },
  { code: "26", name: "26 - المدية (Médéa)", home: 750, desk: 400 },
  { code: "27", name: "27 - مستغانم (Mostaganem)", home: 650, desk: 400 },
  { code: "28", name: "28 - المسيلة (M'Sila)", home: 900, desk: 450 },
  { code: "29", name: "29 - معسكر (Mascara)", home: 600, desk: 400 },
  { code: "30", name: "30 - ورقلة (Ouargla)", home: 950, desk: 500 },
  { code: "31", name: "31 - وهران (Oran)", home: 600, desk: 400 },
  { code: "32", name: "32 - البيض (El Bayadh)", home: 750, desk: 400 },
  { code: "33", name: "33 - إليزي (Illizi)", home: 1200, desk: 600 },
  { code: "34", name: "34 - برج بوعريريج (Bordj Bou Arreridj)", home: 850, desk: 450 },
  { code: "35", name: "35 - بومرداس (Boumerdès)", home: 750, desk: 400 },
  { code: "36", name: "36 - الطارف (El Tarf)", home: 950, desk: 450 },
  { code: "37", name: "37 - تندوف (Tindouf)", home: 1200, desk: 550 },
  { code: "38", name: "38 - تيسمسيلت (Tissemsilt)", home: 750, desk: 400 },
  { code: "39", name: "39 - الوادي (El Oued)", home: 1000, desk: 500 },
  { code: "40", name: "40 - خنشلة (Khenchela)", home: 950, desk: 500 },
  { code: "41", name: "41 - سوق أهراس (Souk Ahras)", home: 950, desk: 500 },
  { code: "42", name: "42 - تيبازة (Tipaza)", home: 750, desk: 400 },
  { code: "43", name: "43 - ميلة (Mila)", home: 900, desk: 450 },
  { code: "44", name: "44 - عين الدفلى (Aïn Defla)", home: 750, desk: 400 },
  { code: "45", name: "45 - النعامة (Naâma)", home: 700, desk: 400 },
  { code: "46", name: "46 - عين تموشنت (Aïn Témouchent)", home: 600, desk: 400 },
  { code: "47", name: "47 - غرداية (Ghardaïa)", home: 950, desk: 500 },
  { code: "48", name: "48 - غليزان (Relizane)", home: 650, desk: 400 },
  { code: "49", name: "49 - تيميمون (Timimoun)", home: 1100, desk: 600 },
  { code: "50", name: "50 - برج باجي مختار (Bordj Badji Mokhtar)", home: 1200, desk: 600 },
  { code: "51", name: "51 - أولاد جلال (Ouled Djellal)", home: 950, desk: 500 },
  { code: "52", name: "52 - بني عباس (Béni Abbès)", home: 1100, desk: 600 },
  { code: "53", name: "53 - عين صالح (In Salah)", home: 1150, desk: 600 },
  { code: "54", name: "54 - عين قزام (In Guezzam)", home: 1300, desk: 600 },
  { code: "55", name: "55 - تقرت (Touggourt)", home: 1000, desk: 500 },
  { code: "56", name: "56 - جانت (Djanet)", home: 1300, desk: 600 },
  { code: "57", name: "57 - المغير (El M'Ghair)", home: 950, desk: 500 },
  { code: "58", name: "58 - المنيعة (El Meniaa)", home: 1000, desk: 500 }
];

const PRODUCTS = {
  pink: {
    key: "pink",
    label: "Centella Poremizing (4 منتجات)",
    shortLabel: "المجموعة الوردية",
    heroName: "Centella Poremizing",
    heroDesc:
      "للمسام الواسعة والبشرة المختلطة والدهنية. تساعد على شدّ مظهر المسام، توازن الدهون، وتعطي مظهراً ناعماً للبشرة.",
    heroBadge: "ترافل كيت • 4 منتجات",
    price: 3000,
    gallery: ["images/pink-kit.jpg", "images/pink-1.jpg", "images/pink-2.jpg", "images/pink-3.jpg", "images/pink-4.jpg"],
    routineTitle: "محتويات المجموعة الوردية",
    routineSub: "روتين من 4 خطوات مصمم للمسام الواسعة والبشرة المختلطة والدهنية.",
    benefits: ["للمسام الواسعة", "توازن الدهون", "بشرة أنعم"],
    steps: [
      {
        img: "images/pink-1.jpg",
        step: "الخطوة 1",
        title: "غسول رغوي",
        text: "ينظف البشرة بعمق، يساعد على إزالة الرؤوس السوداء، مثالي للاستخدام اليومي."
      },
      {
        img: "images/pink-2.jpg",
        step: "الخطوة 2",
        title: "تونر خفيف",
        text: "يحتوي على ملح الهمالايا، ينظف المسام، ينعش البشرة ويوازن مستوى الدهون."
      },
      {
        img: "images/pink-3.jpg",
        step: "الخطوة 3",
        title: "سيروم أمبول خفيف",
        text: "يمتص بسرعة ويهدئ البشرة."
      },
      {
        img: "images/pink-4.jpg",
        step: "الخطوة 4",
        title: "كريم جل",
        text: "تركيبة خفيفة تناسب البشرات الدهنية الحساسة، يرطب دون انسداد الوجه ويعطي ملمساً منعشاً."
      }
    ]
  },
  gold: {
    key: "gold",
    label: "Centella Tone Brightening (5 منتجات)",
    shortLabel: "المجموعة الذهبية",
    heroName: "Centella Tone Brightening",
    heroDesc:
      "للبشرة الباهتة والمتعبة التي فيها بقع وتصبغات. تساعد على توحيد لون البشرة، تقليل التصبغات، وإعطاء إشراقة (Glow).",
    heroBadge: "ترافل كيت • 5 منتجات",
    price: 3000,
    gallery: ["images/gold-kit.jpg", "images/gold-1.jpg", "images/gold-2.jpg", "images/gold-3.jpg", "images/gold-4.jpg", "images/gold-5.jpg"],
    routineTitle: "محتويات المجموعة الذهبية",
    routineSub: "روتين متكامل بخمس خطوات لتفتيح البشرة، توحيد اللون، ومنح إشراقة طبيعية.",
    benefits: ["تفتيح وإشراقة", "لتقليل التصبغات", "روتين كامل 5 خطوات"],
    steps: [
      {
        img: "images/gold-1.jpg",
        step: "الخطوة 1",
        title: "الغسول الزيتي",
        text: "ينقي البشرة بعمق ويزيل كامل بقايا المكياج ويمد بالبشرة نعومة وإشراقة."
      },
      {
        img: "images/gold-2.jpg",
        step: "الخطوة 2",
        title: "الغسول الرغوي",
        text: "يستخدم بعد الزيت ليكمل تنقية المسامات ويمنحك نضارة."
      },
      {
        img: "images/gold-3.jpg",
        step: "الخطوة 3",
        title: "التونر",
        text: "يوازن حموضة البشرة بعد الغسل المزدوج ويغذيها."
      },
      {
        img: "images/gold-4.jpg",
        step: "الخطوة 4",
        title: "الأمبول",
        text: "قوامها أغنى من التونر، دورها ترطيب وتفتيح البشرة."
      },
      {
        img: "images/gold-5.jpg",
        step: "الخطوة 5",
        title: "كريمة مرطبة",
        text: "الخطوة الأخيرة، تغذي البشرة بعمق وتمنح إشراقة."
      }
    ]
  }
};

let currentProductKey = "pink";

function formatDZD(value) {
  return `${Number(value).toLocaleString("ar-DZ")} دج`;
}

function getSelectedDeliveryType() {
  const checked = document.querySelector('input[name="deliveryType"]:checked');
  return checked ? checked.value : "home";
}

function getQty() {
  const qtyInput = document.getElementById("qty");
  const qty = Number.parseInt(qtyInput.value, 10);
  return Number.isNaN(qty) || qty < 1 ? 1 : qty;
}

function updateSummary() {
  const product = PRODUCTS[currentProductKey];
  const qty = getQty();
  const wilayaCode = document.getElementById("wilaya").value;
  const deliveryType = getSelectedDeliveryType();

  const productTotal = product.price * qty;
  document.getElementById("sumProduct").textContent = `${formatDZD(product.price)} × ${qty}`;

  if (!wilayaCode) {
    document.getElementById("sumDelivery").textContent = "—";
    document.getElementById("sumTotal").textContent = `${formatDZD(productTotal)}`;
    return;
  }

  const wilaya = WILAYAS.find((w) => w.code === wilayaCode);
  if (!wilaya) return;

  const deliveryPrice = deliveryType === "home" ? wilaya.home : wilaya.desk;
  const total = productTotal + deliveryPrice;

  document.getElementById("sumDelivery").textContent = formatDZD(deliveryPrice);
  document.getElementById("sumTotal").textContent = formatDZD(total);
}

function renderThumbs(gallery) {
  const thumbsWrap = document.getElementById("heroThumbs");
  thumbsWrap.innerHTML = "";
  const maxThumbs = Math.min(gallery.length, 6);

  for (let i = 0; i < maxThumbs; i += 1) {
    const src = gallery[i];
    const btn = document.createElement("button");
    btn.className = `thumb-btn${i === 0 ? " active" : ""}`;
    btn.type = "button";
    btn.setAttribute("aria-label", `صورة ${i + 1}`);

    const img = document.createElement("img");
    img.src = src;
    img.alt = "صورة مصغرة للمنتج";
    img.onerror = () => {
      img.src = "https://placehold.co/300x400/F7F3EE/5C111E?text=UMBRA";
    };

    btn.appendChild(img);
    btn.addEventListener("click", () => {
      const heroImg = document.getElementById("heroMainImage");
      heroImg.src = src;
      document.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });

    thumbsWrap.appendChild(btn);
  }
}

function renderRoutine(product) {
  const grid = document.getElementById("routineGrid");
  grid.innerHTML = "";

  product.steps.forEach((item) => {
    const card = document.createElement("article");
    card.className = "routine-card";

    const img = document.createElement("img");
    img.src = item.img;
    img.alt = item.title;
    img.loading = "lazy";
    img.onerror = () => {
      img.src = "https://placehold.co/600x800/F7F3EE/5C111E?text=UMBRA";
    };
    img.addEventListener("click", () => openLightbox(item.img));

    const body = document.createElement("div");
    body.className = "routine-card-body";

    body.innerHTML = `
      <span class="routine-card-step">${item.step}</span>
      <h3 class="routine-card-title">${item.title}</h3>
      <p class="routine-card-text">${item.text}</p>
    `;

    card.appendChild(img);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

function applyProduct(key, preserveScroll = false) {
  const product = PRODUCTS[key];
  if (!product) return;
  const y = preserveScroll ? (window.scrollY || window.pageYOffset || 0) : null;
  currentProductKey = key;

  document.body.setAttribute("data-theme", key);

  document.getElementById("heroProductName").textContent = product.heroName;
  document.getElementById("heroProductDesc").textContent = product.heroDesc;
  document.getElementById("heroPrice").textContent = formatDZD(product.price);
  document.getElementById("heroBadge").textContent = product.heroBadge;

  const heroImg = document.getElementById("heroMainImage");
  heroImg.src = product.gallery[0];
  heroImg.onerror = () => {
    heroImg.src = "https://placehold.co/600x800/F7F3EE/5C111E?text=UMBRA+Kit";
  };

  if (preserveScroll && y !== null) {
    requestAnimationFrame(() => {
      window.scrollTo(0, y);
      requestAnimationFrame(() => window.scrollTo(0, y));
    });
  }

  const benefitsWrap = document.getElementById("heroBenefits");
  benefitsWrap.innerHTML = product.benefits
    .map((b) => `<span><i class="fa-solid fa-check"></i> ${b}</span>`)
    .join("");

  document.getElementById("routineTitle").textContent = product.routineTitle;
  document.getElementById("routineSub").textContent = product.routineSub;

  document.getElementById("selectedProductName").textContent = product.label;

  document.getElementById("switchPink").classList.toggle("active", key === "pink");
  document.getElementById("switchGold").classList.toggle("active", key === "gold");
  document.getElementById("switchPink").setAttribute("aria-selected", key === "pink" ? "true" : "false");
  document.getElementById("switchGold").setAttribute("aria-selected", key === "gold" ? "true" : "false");

  const pickPink = document.getElementById("pickPink");
  const pickGold = document.getElementById("pickGold");
  if (pickPink && pickGold) {
    pickPink.classList.toggle("is-active", key === "pink");
    pickGold.classList.toggle("is-active", key === "gold");
  }

  renderThumbs(product.gallery);
  renderRoutine(product);
  updateSummary();
}

function populateWilayas() {
  const select = document.getElementById("wilaya");
  WILAYAS.forEach((w) => {
    const opt = document.createElement("option");
    opt.value = w.code;
    opt.textContent = w.name;
    select.appendChild(opt);
  });
}

function openLightbox(src) {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  img.src = src;
  box.classList.add("active");
  box.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const box = document.getElementById("lightbox");
  box.classList.remove("active");
  box.setAttribute("aria-hidden", "true");
}

function validateForm() {
  let isValid = true;

  const name = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const wilaya = document.getElementById("wilaya").value;

  document.getElementById("errName").textContent = "";
  document.getElementById("errPhone").textContent = "";
  document.getElementById("errWilaya").textContent = "";

  if (name.length < 3) {
    document.getElementById("errName").textContent = "الرجاء إدخال الاسم الكامل (3 أحرف على الأقل).";
    isValid = false;
  }

  const phoneRegex = /^(05|06|07)[0-9]{8}$/;
  if (!phoneRegex.test(phone)) {
    document.getElementById("errPhone").textContent = "رقم الهاتف غير صحيح. يجب أن يكون 10 أرقام ويبدأ بـ 05 أو 06 أو 07.";
    isValid = false;
  }

  if (!wilaya) {
    document.getElementById("errWilaya").textContent = "الرجاء اختيار الولاية.";
    isValid = false;
  }

  return isValid;
}

function clearForm() {
  document.getElementById("orderForm").reset();
  document.getElementById("qty").value = "1";
  applyProduct("pink");
  document.getElementById("errName").textContent = "";
  document.getElementById("errPhone").textContent = "";
  document.getElementById("errWilaya").textContent = "";
  updateSummary();
}

async function submitOrder(event) {
  event.preventDefault();
  if (!validateForm()) return;

  const product = PRODUCTS[currentProductKey];
  const qty = getQty();
  const wilayaCode = document.getElementById("wilaya").value;
  const wilaya = WILAYAS.find((w) => w.code === wilayaCode);
  const deliveryType = getSelectedDeliveryType();
  const deliveryPrice = deliveryType === "home" ? wilaya.home : wilaya.desk;
  const productTotal = product.price * qty;
  const totalPrice = productTotal + deliveryPrice;

  const orderData = {
    product: `${product.shortLabel} - ${product.heroName}`,
    quantity: qty,
    name: document.getElementById("fullName").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    wilaya: wilaya.name,
    deliveryType: deliveryType === "home" ? "للمنزل" : "للمكتب",
    deliveryPrice,
    totalPrice
  };

  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  submitBtn.classList.add("is-loading");

  try {
    if (GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_SCRIPT_URL") {
      console.warn("GOOGLE_SCRIPT_URL غير مضبوط بعد. بيانات الطلب (معاينة):", orderData);
    } else {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });
    }

    document.getElementById("successMessage").textContent = `شكراً لك ${orderData.name}. طلبك لـ ${orderData.product} (الكمية: ${orderData.quantity}) بقيمة إجمالية ${formatDZD(totalPrice)} تم استلامه. سنتواصل معك على ${orderData.phone}.`;
    document.getElementById("successPanel").classList.add("active");
    document.getElementById("successPanel").setAttribute("aria-hidden", "false");

    if (typeof fbq === "function") {
      fbq("track", "Purchase", {
        value: totalPrice,
        currency: "DZD",
        content_ids: [product.key],
        contents: [{ id: product.key, quantity: qty }],
        content_type: "product",
        num_items: qty
      });
    }
  } catch (error) {
    console.error("Order submit error:", error);
    alert("حدث خطأ أثناء إرسال الطلب. الرجاء المحاولة مرة أخرى أو التواصل عبر واتساب.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.classList.remove("is-loading");
  }
}

function applyTheme(mode) {
  document.body.setAttribute("data-mode", mode);
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const icon = btn.querySelector("i");
  if (mode === "dark") {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    btn.setAttribute("aria-label", "تبديل للوضع النهاري");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
    btn.setAttribute("aria-label", "تبديل للوضع الليلي");
  }
}

function init() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  window.scrollTo(0, 0);

  populateWilayas();
  applyProduct("pink");

  const savedMode = localStorage.getItem("umbra_mode") || "light";
  applyTheme(savedMode);

  document.getElementById("yearNow").textContent = new Date().getFullYear();

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.body.getAttribute("data-mode") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("umbra_mode", next);
    });
  }

  document.getElementById("switchPink").addEventListener("click", () => applyProduct("pink", true));
  document.getElementById("switchGold").addEventListener("click", () => applyProduct("gold", true));

  const pickPink = document.getElementById("pickPink");
  const pickGold = document.getElementById("pickGold");
  const onPick = (key, ev) => {
    if (ev && typeof ev.preventDefault === "function") ev.preventDefault();
    if (ev && typeof ev.stopPropagation === "function") ev.stopPropagation();
    const y = window.scrollY || window.pageYOffset || 0;
    const body = document.body;
    const html = document.documentElement;
    body.style.position = "fixed";
    body.style.top = `-${y}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    html.style.overflow = "hidden";
    applyProduct(key);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        body.style.position = "";
        body.style.top = "";
        body.style.left = "";
        body.style.right = "";
        body.style.width = "";
        html.style.overflow = "";
        window.scrollTo(0, y);
      });
    });
    if (document.activeElement && typeof document.activeElement.blur === "function") {
      try { document.activeElement.blur(); } catch (_) {}
    }
  };
  if (pickPink) {
    pickPink.addEventListener("mousedown", () => {
      window.__umbraPickScrollY = window.scrollY || window.pageYOffset || 0;
    }, { passive: true });
    pickPink.addEventListener("touchstart", () => {
      window.__umbraPickScrollY = window.scrollY || window.pageYOffset || 0;
    }, { passive: true });
    pickPink.addEventListener("click", (e) => onPick("pink", e));
  }
  if (pickGold) {
    pickGold.addEventListener("mousedown", () => {
      window.__umbraPickScrollY = window.scrollY || window.pageYOffset || 0;
    }, { passive: true });
    pickGold.addEventListener("touchstart", () => {
      window.__umbraPickScrollY = window.scrollY || window.pageYOffset || 0;
    }, { passive: true });
    pickGold.addEventListener("click", (e) => onPick("gold", e));
  }

  document.getElementById("qtyMinus").addEventListener("click", () => {
    const qtyInput = document.getElementById("qty");
    const current = Number.parseInt(qtyInput.value, 10) || 1;
    qtyInput.value = String(Math.max(1, current - 1));
    updateSummary();
  });

  document.getElementById("qtyPlus").addEventListener("click", () => {
    const qtyInput = document.getElementById("qty");
    const current = Number.parseInt(qtyInput.value, 10) || 1;
    qtyInput.value = String(current + 1);
    updateSummary();
  });

  document.getElementById("wilaya").addEventListener("change", updateSummary);
  document.querySelectorAll('input[name="deliveryType"]').forEach((input) => {
    input.addEventListener("change", updateSummary);
  });

  document.getElementById("heroMainImage").addEventListener("click", (e) => {
    openLightbox(e.target.src);
  });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.getElementById("orderForm").addEventListener("submit", submitOrder);

  document.getElementById("newOrderBtn").addEventListener("click", () => {
    document.getElementById("successPanel").classList.remove("active");
    document.getElementById("successPanel").setAttribute("aria-hidden", "true");
    clearForm();
    const orderSection = document.getElementById("order");
    if (orderSection) orderSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

document.addEventListener("DOMContentLoaded", init);
