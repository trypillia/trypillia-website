{
  "title": "assertThrows",
  "layout": "brand-docs",
  "order": 111,
  "section": "stdlib",
  "module": "Test",
  "method": "assertThrows",
  "slug": "assertThrows"
}
## assertThrows

```try
assertThrows(fn: Function, message: String) -> Void
```

Перевіряє, що передана функція кидає помилку під час виконання.

### Параметри

| Параметр | Опис |
| --- | --- |
| `fn: Function` | Функція, яка має кинути помилку. |
| `message: String` | Повідомлення (необовʼязково). |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
assertThrows(fn() { OS.getEnv("НЕМА").unwrap(); });
```
