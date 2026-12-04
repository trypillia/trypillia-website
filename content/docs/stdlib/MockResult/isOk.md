{
  "title": "MockResult.isOk",
  "layout": "brand-docs",
  "order": 55,
  "section": "stdlib",
  "module": "MockResult",
  "method": "isOk",
  "slug": "isOk"
}
## MockResult.isOk

```try
MockResult.isOk() -> Bool
```

Повертає `true`, якщо тестовий результат успішний.

### Повертає

`Bool` — чи є результат успішним.

### Приклад

```try
let r = MockResult.ok(1);
print(r.isOk());  // true
```
