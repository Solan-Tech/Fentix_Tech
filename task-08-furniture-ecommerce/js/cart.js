/* =========================================================
   CART MODULE
   Persists cart to localStorage so the count/contents survive
   a page refresh.
   ========================================================= */

const CART_STORAGE_KEY = "furnitur_cart";

const Cart = {
  items: [],

  load() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      this.items = raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
      this.items = [];
    }
    return this.items;
  },

  save() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  },

  add(product, qty = 1) {
    const existing = this.items.find((i) => i.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty,
      });
    }
    this.save();
  },

  updateQty(id, qty) {
    const item = this.items.find((i) => i.id === id);
    if (!item) return;
    item.qty = qty;
    if (item.qty <= 0) {
      this.remove(id);
      return;
    }
    this.save();
  },

  remove(id) {
    this.items = this.items.filter((i) => i.id !== id);
    this.save();
  },

  clear() {
    this.items = [];
    this.save();
  },

  count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  total() {
    return this.items.reduce((sum, i) => sum + i.qty * i.price, 0);
  },
};
