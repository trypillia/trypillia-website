{
  "title": "Класи",
  "layout": "brand-docs",
  "order": 10,
  "section": "language",
  "slug": "classes"
}
## Класи

Клас описується ключовим словом `class`. Поля оголошуються через `let`, конструктор — це метод `init`, а всередині методів доступ до полів здійснюється через `this`. Екземпляр створюється викликом імені класу.

```try
class Dog {
  let name;
  fn init(n) {
    this.name = n;
  }
  fn bark() {
    return this.name + " гавкає";
  }
}

let d = Dog("Рекс");
print(d.name);     // Рекс
print(d.bark());   // Рекс гавкає
```

### Поля

Поля класу можна читати й змінювати через крапкову нотацію.

```try
class Point {
  let x;
  let y;
  fn init(x, y) {
    this.x = x;
    this.y = y;
  }
}

let p = Point(1, 2);
print(p.x);   // 1
p.x = 10;     // поля можна змінювати ззовні
print(p.x);   // 10
```

### Модифікатори доступу

Члени класу можуть мати модифікатори `public`, `private` та `protected`. Спроба звернутися до приватного члена ззовні класу викликає помилку доступу.

```try
class Account {
  private let balance;
  fn init(b) {
    this.balance = b;
  }
  public fn getBalance() {
    return this.balance;
  }
}

let a = Account(100);
print(a.getBalance());   // 100
// print(a.balance);     // помилка доступу: поле приватне
```

### Статичні члени

Метод, позначений `static`, належить самому класу, а не його екземпляру, тож викликається через імʼя класу.

```try
class MathUtil {
  static fn square(x) {
    return x * x;
  }
}

print(MathUtil.square(5));   // 25  (виклик без створення екземпляра)
```
