{
  "title": "assert",
  "layout": "brand-docs",
  "order": 108,
  "section": "stdlib",
  "module": "Test",
  "method": "assert",
  "slug": "assert"
}
## assert

```try
assert(condition: Any, message: String) -> Void
```

Перевіряє, що умова істинна. Якщо ні — тест провалюється з необовʼязковим повідомленням.

### Параметри

| Параметр | Опис |
| --- | --- |
| `condition: Any` | Умова, що має бути істинною. |
| `message: String` | Повідомлення про помилку (необовʼязково). |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
assert(1 + 1 == 2, "математика працює");
```
