{
  "title": "assertEq",
  "layout": "brand-docs",
  "order": 109,
  "section": "stdlib",
  "module": "Test",
  "method": "assertEq",
  "slug": "assertEq"
}
## assertEq

```try
assertEq(actual: Any, expected: Any, message: String) -> Void
```

Перевіряє рівність двох значень.

### Параметри

| Параметр | Опис |
| --- | --- |
| `actual: Any` | Фактичне значення. |
| `expected: Any` | Очікуване значення. |
| `message: String` | Повідомлення (необовʼязково). |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
assertEq("hello".length(), 5);
```
