{
  "title": "assertNeq",
  "layout": "brand-docs",
  "order": 110,
  "section": "stdlib",
  "module": "Test",
  "method": "assertNeq",
  "slug": "assertNeq"
}
## assertNeq

```try
assertNeq(actual: Any, unexpected: Any, message: String) -> Void
```

Перевіряє, що два значення НЕ рівні.

### Параметри

| Параметр | Опис |
| --- | --- |
| `actual: Any` | Фактичне значення. |
| `unexpected: Any` | Значення, якому воно не має дорівнювати. |
| `message: String` | Повідомлення (необовʼязково). |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
assertNeq("a", "b");
```
