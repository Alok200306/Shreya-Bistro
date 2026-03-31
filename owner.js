const MENU_STORAGE_KEY = "shreyaMenuV1";

// same default data as customer page, taki first time dono sync rahein
const defaultMenuDataOwner = {
  categories: [
    // sirf structure important hai, values same hi rakhe hain
    ...structuredClone(
      (function () {
        // chota trick: is file me bhi same default chahiye to
        return {
          categories: [
            {
              id: "starters",
              name: "Starters",
              type: "food",
              items: []
            },
            {
              id: "mains",
              name: "Main Course",
              type: "food",
              items: []
            },
            {
              id: "desserts",
              name: "Desserts",
              type: "food",
              items: []
            },
            {
              id: "drinks",
              name: "Drinks",
              type: "food",
              items: []
            },
            {
              id: "tables",
              name: "Table Plans",
              type: "table",
              items: []
            }
          ]
        };
      })()
    ).categories
  ]
};

function loadMenuDataOwner() {
  try {
    const saved = localStorage.getItem(MENU_STORAGE_KEY);
    if (!saved) return structuredClone(defaultMenuDataOwner);
    const parsed = JSON.parse(saved);
    if (!parsed.categories) return structuredClone(defaultMenuDataOwner);
    return parsed;
  } catch (e) {
    console.warn("Failed to load menu from storage, using defaults.", e);
    return structuredClone(defaultMenuDataOwner);
  }
}

function saveMenuDataOwner(data) {
  try {
    localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    alert("Error: Menu save nahi ho paya. Storage full ya disabled ho sakta hai.");
  }
}

// Simple id generator
function makeId(name) {
  return (
    name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") +
    "_" +
    Math.floor(Math.random() * 100000)
  );
}

const ownerForm = document.getElementById("ownerForm");
const categorySelect = document.getElementById("categorySelect");
const itemNameInput = document.getElementById("itemName");
const itemPriceInput = document.getElementById("itemPrice");
const itemImageInput = document.getElementById("itemImage");
const itemDescInput = document.getElementById("itemDesc");

const listCategorySelect = document.getElementById("listCategorySelect");
const itemsList = document.getElementById("itemsList");

let menuDataOwner = loadMenuDataOwner();

function findCategoryById(id) {
  return menuDataOwner.categories.find((c) => c.id === id);
}

function renderItemsList() {
  const catId = listCategorySelect.value;
  const cat = findCategoryById(catId);
  if (!cat || !itemsList) return;

  itemsList.innerHTML = "";

  if (!cat.items.length) {
    itemsList.innerHTML =
      '<p class="owner-sub">Is category me abhi koi item nahi hai.</p>';
    return;
  }

  cat.items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "owner-item-row";

    const main = document.createElement("div");
    main.className = "owner-item-main";

    const nameSpan = document.createElement("span");
    nameSpan.className = "owner-item-name";
    nameSpan.textContent = item.name;

    const priceSpan = document.createElement("span");
    priceSpan.className = "owner-item-price";
    priceSpan.textContent = `₹${item.price}`;

    const descSpan = document.createElement("span");
    descSpan.className = "owner-item-desc";
    descSpan.textContent = item.description || "";

    main.appendChild(nameSpan);
    main.appendChild(priceSpan);
    if (item.description) main.appendChild(descSpan);

    const delBtn = document.createElement("button");
    delBtn.className = "owner-delete-btn";
    delBtn.textContent = "Delete";

    delBtn.addEventListener("click", () => {
      const sure = confirm(`Delete "${item.name}"?`);
      if (!sure) return;
      cat.items = cat.items.filter((i) => i.id !== item.id);
      saveMenuDataOwner(menuDataOwner);
      renderItemsList();
      alert("Item delete ho gaya. Customer page refresh karne par change dikhega.");
    });

    row.appendChild(main);
    row.appendChild(delBtn);

    itemsList.appendChild(row);
  });
}

// New item add
if (ownerForm) {
  ownerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const catId = categorySelect.value;
    const cat = findCategoryById(catId);
    if (!cat) {
      alert("Category nahi mili.");
      return;
    }

    const name = itemNameInput.value.trim();
    const price = Number(itemPriceInput.value);
    const image = itemImageInput.value.trim();
    const desc = itemDescInput.value.trim();

    if (!name || !image || isNaN(price)) {
      alert("Name, price aur photo URL sahi bharo.");
      return;
    }

    const newItem = {
      id: makeId(name),
      name,
      price,
      image,
      description: desc
    };

    cat.items.push(newItem);
    saveMenuDataOwner(menuDataOwner);

    ownerForm.reset();
    // default value wapas "starters" hi rahe
    categorySelect.value = catId;

    // agar same category dekh rahe ho to list update karo
    if (listCategorySelect.value === catId) {
      renderItemsList();
    }

    alert(
      "Item add ho gaya ✅\n\nAb customer wale page (index.html) ko refresh karoge to naya dish dikh jayega."
    );
  });
}

// Category change in list
if (listCategorySelect) {
  listCategorySelect.addEventListener("change", renderItemsList);
}

// Init
renderItemsList();
