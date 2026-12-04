{
  "title": "beforeEach",
  "layout": "brand-docs",
  "order": 113,
  "section": "stdlib",
  "module": "Test",
  "method": "beforeEach",
  "slug": "beforeEach"
}
## beforeEach

```try
beforeEach(fn: Function) -> Void
```

Реєструє функцію, яка виконується перед кожним тестом.

### Параметри

| Параметр | Опис |
| --- | --- |
| `fn: Function` | Функція підготовки. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
beforeEach(fn() { print("перед тестом"); });
```
