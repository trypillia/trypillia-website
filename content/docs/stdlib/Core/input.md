{
  "title": "Core.input",
  "layout": "brand-docs",
  "order": 18,
  "section": "stdlib",
  "module": "Core",
  "method": "input",
  "slug": "input"
}
## input

```try
input(prompt: String) -> String
```

Виводить необов'язкове запрошення та зчитує один рядок із клавіатури. Повертає введений рядок без символу перенесення.

### Параметри

| Параметр | Опис |
| --- | --- |
| `prompt: String` | Необов'язковий текст запрошення перед зчитуванням. |

### Повертає

`String` — введений користувачем рядок.

### Приклад

```try
let name = input("Ваше ім'я: ");
print("Привіт, " + name + "!");
```
