{
  "title": "Regex.test",
  "layout": "brand-docs",
  "order": 72,
  "section": "stdlib",
  "module": "Regex",
  "method": "test",
  "slug": "test"
}
## Regex.test

```try
Regex.test(pattern: String, text: String) -> Bool
```

Перевіряє, чи відповідає текст заданому регулярному виразу. Повертає `nil`, якщо шаблон некоректний.

### Параметри

| Параметр | Опис |
| --- | --- |
| `pattern: String` | Регулярний вираз. |
| `text: String` | Текст для перевірки. |

### Повертає

`Bool` — чи знайдено відповідність.

### Приклад

```try
print(Regex.test("[0-9]+", "abc123"));  // true
```
