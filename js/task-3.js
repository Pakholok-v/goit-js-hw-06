class StringBuilder {
  #value;

  /**
   * Конструктор приймає початкове значення і записує його в #value.
   * @param {string} initialValue - Початковий рядок.
   */
  constructor(initialValue) {
    this.#value = initialValue;
  }

  /**
   * Повертає поточне значення приватної властивості #value.
   * @returns {string} - Поточний рядок.
   */
  getValue() {
    return this.#value;
  }

  /**
   * Додає рядок str в кінець значення #value.
   * @param {string} str - Рядок для додавання в кінець.
   */
  padEnd(str) {
    this.#value = this.#value + str;
  }

  /**
   * Додає рядок str на початок значення #value.
   * @param {string} str - Рядок для додавання на початок.
   */
  padStart(str) {
    this.#value = str + this.#value;
  }

  /**
   * Додає рядок str на початок і в кінець значення #value.
   * @param {string} str - Рядок для додавання з обох сторін.
   */
  padBoth(str) {
    this.padStart(str); // Додаємо на початок
    this.padEnd(str);   // Додаємо в кінець
    
    // Альтернативний варіант:
    // this.#value = str + this.#value + str;
  }
}

// --- Код для перевірки коректності роботи класу ---

const builder = new StringBuilder(".");
console.log(builder.getValue()); // "."

builder.padStart("^");
console.log(builder.getValue()); // "^."

builder.padEnd("^");
console.log(builder.getValue()); // "^.^"

builder.padBoth("=");
console.log(builder.getValue()); // "=^.^="
