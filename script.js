// ---------- Shared menu data (default) ----------
const MENU_STORAGE_KEY = "shreyaMenuV1";

const defaultMenuData = {
  categories: [
    {
      id: "starters",
      name: "Starters",
      type: "food",
      items: [
        {
          id: "paneer_tikka",
          name: "Paneer Tikka",
          price: 240,
          image:
            "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Char-grilled paneer cubes marinated in spicy yogurt."
        },
        {
          id: "veg_manchurian",
          name: "Veg Manchurian",
          price: 220,
          image:
            "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Crispy veggie balls tossed in tangy sauce."
        },
        {
          id: "corn_cheese",
          name: "Corn Cheese Balls",
          price: 210,
          image:
            "https://images.pexels.com/photos/3731474/pexels-photo-3731474.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Golden fried balls loaded with cheese & corn."
        }
      ]
    },
    {
      id: "mains",
      name: "Main Course",
      type: "food",
      items: [
        {
          id: "pbm",
          name: "Paneer Butter Masala",
          price: 280,
          image:
            "https://images.pexels.com/photos/14386713/pexels-photo-14386713.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Rich, creamy tomato gravy with soft paneer."
        },
        {
          id: "dal_makhani",
          name: "Dal Makhani",
          price: 240,
          image:
            "https://images.pexels.com/photos/6287520/pexels-photo-6287520.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Slow-cooked black lentils with butter & spices."
        },
        {
          id: "veg_handi",
          name: "Veg Handi",
          price: 260,
          image:
            "https://images.pexels.com/photos/3731477/pexels-photo-3731477.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Seasonal veggies cooked in a rich, creamy gravy."
        }
      ]
    },
    {
      id: "desserts",
      name: "Desserts",
      type: "food",
      items: [
        {
          id: "lava_cake",
          name: "Chocolate Lava Cake",
          price: 180,
          image:
            "https://images.pexels.com/photos/4109993/pexels-photo-4109993.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Warm chocolate cake with gooey center."
        },
        {
          id: "gulab_jamun",
          name: "Gulab Jamun (2 pcs)",
          price: 90,
          image:
            "https://images.pexels.com/photos/14375670/pexels-photo-14375670.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Soft dumplings dipped in sugar syrup."
        }
      ]
    },
    {
      id: "drinks",
      name: "Drinks",
      type: "food",
      items: [
        {
          id: "fresh_lime",
          name: "Fresh Lime Soda",
          price: 80,
          image:
            "https://images.pexels.com/photos/5531525/pexels-photo-5531525.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Choice of sweet / salted / mixed."
        },
        {
          id: "mint_mojito",
          name: "Virgin Mint Mojito",
          price: 140,
          image:
            "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Refreshing mint & lemon cooler."
        }
      ]
    },
    {
      id: "tables",
      name: "Table Plans",
      type: "table",
      items: [
        {
          id: "couple",
          name: "Couple Table (Candle Light)",
          price: 799,
          image:
            "https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Romantic decor, candles, complimentary dessert."
        },
        {
          id: "family",
          name: "Family Table (4–6 Guests)",
          price: 999,
          image:
            "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Spacious seating with special kids’ menu."
        },
        {
          id: "party",
          name: "Party Area (10+ Guests)",
          price: 2499,
          image:
            "https://images.pexels.com/photos/167404/pexels-photo-167404.jpeg?auto=compress&cs=tinysrgb&w=800",
          description: "Decor, music & dedicated service staff."
        }
      ]
    }
  ]
};

function loadMenuData() {
  try {
    const saved = localStorage.getItem(MENU_STORAGE_KEY);
    if (!saved) return structuredClone(defaultMenuData);
    const parsed = JSON.parse(saved);
    if (!parsed.categories) return structuredClone(defaultMenuData);
    return parsed;
  } catch (e) {
    console.warn("Failed to load menu from storage, using defaults.", e);
    return structuredClone(defaultMenuData);
  }
}

// ---------- Render functions ----------
function renderHighlights(menuData) {
  const list = document.getElementById("highlightsList");
  if (!list) return;
  list.innerHTML = "";

  const starters = menuData.categories.find((c) => c.id === "starters");
  if (!starters || !starters.items.length) return;

  starters.items.slice(0, 3).forEach((item) => {
    const li = document.createElement("li");
    const nameSpan = document.createElement("span");
    nameSpan.textContent = item.name;
    const priceSpan = document.createElement("span");
    priceSpan.textContent = `₹${item.price}`;
    li.appendChild(nameSpan);
    li.appendChild(priceSpan);
    list.appendChild(li);
  });
}

function renderMenuGrid(menuData) {
  const container = document.getElementById("menuGrid");
  if (!container) return;
  container.innerHTML = "";

  const foodCategories = menuData.categories.filter((c) => c.type === "food");

  foodCategories.forEach((cat) => {
    const card = document.createElement("div");
    card.className = "menu-card";

    const title = document.createElement("h3");
    title.textContent = cat.name;
    card.appendChild(title);

    const list = document.createElement("div");
    list.className = "menu-items";

    cat.items.forEach((item) => {
      const itemCard = document.createElement("div");
      itemCard.className = "menu-item-card";

      const imgWrap = document.createElement("div");
      imgWrap.className = "menu-item-image-wrap";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      imgWrap.appendChild(img);

      const info = document.createElement("div");
      info.className = "menu-item-info";

      const top = document.createElement("div");
      top.className = "menu-item-top";
      const nameSpan = document.createElement("span");
      nameSpan.className = "menu-item-name";
      nameSpan.textContent = item.name;
      const priceSpan = document.createElement("span");
      priceSpan.className = "menu-item-price";
      priceSpan.textContent = `₹${item.price}`;
      top.appendChild(nameSpan);
      top.appendChild(priceSpan);

      info.appendChild(top);

      if (item.description) {
        const descP = document.createElement("p");
        descP.className = "menu-item-desc";
        descP.textContent = item.description;
        info.appendChild(descP);
      }

      const orderBtn = document.createElement("button");
      orderBtn.className = "btn primary-btn tiny-btn";
      orderBtn.textContent = "Order Now";
      orderBtn.addEventListener("click", () => {
        alert(
          `Demo: "${item.name}" order button click.\n\nIsko aap baad me WhatsApp ya backend se connect kar sakte ho.`
        );
      });

      info.appendChild(orderBtn);

      itemCard.appendChild(imgWrap);
      itemCard.appendChild(info);

      list.appendChild(itemCard);
    });

    card.appendChild(list);
    container.appendChild(card);
  });
}

function renderTablePlans(menuData) {
  const container = document.getElementById("tablePlans");
  if (!container) return;
  container.innerHTML = "";

  const tablesCategory = menuData.categories.find((c) => c.id === "tables");
  if (!tablesCategory) return;

  tablesCategory.items.forEach((plan) => {
    const card = document.createElement("div");
    card.className = "table-card";

    const name = document.createElement("div");
    name.className = "table-name";
    name.textContent = plan.name;

    const price = document.createElement("div");
    price.className = "table-price";
    price.textContent = `From ₹${plan.price}`;

    const desc = document.createElement("div");
    desc.className = "table-desc";
    desc.textContent =
      plan.description || "Perfect setup for your special evening.";

    const btn = document.createElement("button");
    btn.className = "btn secondary-btn tiny-btn";
    btn.textContent = "Book This Table";
    btn.addEventListener("click", () => {
      alert(
        `Demo: "${plan.name}" table booking button click.\n\nIsko aap reservation form ya WhatsApp link se connect kar sakte ho.`
      );
    });

    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(desc);
    card.appendChild(btn);

    container.appendChild(card);
  });
}

// ---------- UI: nav, smooth scroll, year, reservation submit ----------
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 70,
          behavior: "smooth"
        });
      }
    }
  });
});

const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Reservation form demo behaviour
const reservationForm = document.getElementById("reservationForm");
if (reservationForm) {
  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert(
      "Reservation form submitted (demo).\n\nBackend / WhatsApp integration add karne par yahan se data send hoga."
    );
    reservationForm.reset();
  });
}

// ---------- Init ----------
const menuData = loadMenuData();
renderHighlights(menuData);
renderMenuGrid(menuData);
renderTablePlans(menuData);
