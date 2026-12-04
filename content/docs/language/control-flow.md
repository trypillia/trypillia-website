{
  "title": "Керуючі конструкції",
  "layout": "brand-docs",
  "order": 11,
  "section": "language",
  "slug": "control-flow"
}
## Керуючі конструкції

### Умови

Розгалуження виконується конструкцією `if` / `else if` / `else`. Умова записується в круглих дужках.

```try
let x = 5;
if (x > 10) {
  print("велике");
} else if (x >= 0) {
  print("невідʼємне");
} else {
  print("відʼємне");
}
// невідʼємне
```

### Цикл while та do…while

`while` перевіряє умову перед кожною ітерацією. `do…while` виконує тіло принаймні один раз, а лише потім перевіряє умову.

```try
let i = 0;
let sum = 0;
while (i < 5) {
  sum += i;
  i++;
}
print(sum);   // 10
```

```try
let x = 0;
do {
  x++;
} while (false);
print(x);   // 1  (тіло виконується хоча б раз)
```

### Цикл for

Класичний `for` складається з ініціалізації, умови та кроку.

```try
let sum = 0;
for (let i = 0; i < 5; i++) {
  sum += i;
}
print(sum);   // 10
```

Форма `for … in` перебирає елементи колекції.

```try
let total = 0;
for (let n in [10, 20, 30]) {
  total += n;
}
print(total);   // 60
```

### break та continue

`break` достроково завершує цикл, а `continue` переходить до наступної ітерації.

```try
let sum = 0;
let i = 0;
while (i < 5) {
  i++;
  if (i == 3) continue;  // пропустити ітерацію
  if (i == 5) break;     // вийти з циклу
  sum += i;
}
print(sum);   // 1 + 2 + 4 = 7
```

### switch

`switch` порівнює значення з гілками `case`. Гілка `default` виконується, якщо жодна не збіглася. Гілки не «провалюються» одна в одну — після збігу виконується лише відповідний блок.

```try
let grade = "b";
switch (grade) {
  case "a": print("відмінно");
  case "b": print("добре");
  default: print("інше");
}
// добре  (гілки не «провалюються» одна в одну)
```
