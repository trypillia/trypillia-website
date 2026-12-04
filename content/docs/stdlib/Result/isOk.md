{
  "title": "Result.isOk",
  "layout": "brand-docs",
  "order": 75,
  "section": "stdlib",
  "module": "Result",
  "method": "isOk",
  "slug": "isOk"
}
## Result.isOk

```try
Result.isOk() -> Bool
```

Повертає `true`, якщо результат успішний.

### Повертає

`Bool` — чи є результат успішним.

### Приклад

```try
let r = Result.ok(1);
print(r.isOk());  // true
```
