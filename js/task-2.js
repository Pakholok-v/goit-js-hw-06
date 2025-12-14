class Storage {
  #items;

  /**
   * Конструктор приймає початковий масив товарів і записує його в #items.
   * @param {Array<string>} initialItems - Початковий масив товарів.
   */
  constructor(initialItems) {
    this.#items = initialItems;
  }

  /**
   * Повертає масив поточних товарів.
   * @returns {Array<string>} - Поточний масив товарів.
   */
  getItems() {
    return this.#items;
  }

  /**
   * Додає новий товар до масиву #items.
   * @param {string} newItem - Новий товар, який потрібно додати.
   */
  addItem(newItem) {
    this.#items.push(newItem);
  }

  /**
   * Видаляє товар із масиву #items за назвою.
   * Використовує метод filter() для створення нового масиву без itemToRemove.
   * @param {string} itemToRemove - Назва товару, який потрібно видалити.
   */
  removeItem(itemToRemove) {
    this.#items = this.#items.filter(item => item !== itemToRemove);
  }
}

const storage = new Storage(["Nanitoids", "Prolonger", "Antigravitator"]);
console.log(storage.getItems());

storage.addItem("Droid");
console.log(storage.getItems());

storage.removeItem("Prolonger");
console.log(storage.getItems());

storage.removeItem("Scaner");
console.log(storage.getItems());