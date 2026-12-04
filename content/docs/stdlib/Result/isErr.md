{
  "title": "Result.isErr",
  "layout": "brand-docs",
  "order": 74,
  "section": "stdlib",
  "module": "Result",
  "method": "isErr",
  "slug": "isErr"
}
## Result.isErr

```try
Result.isErr() -> Bool
```

Повертає `true`, якщо результат є помилкою.

### Повертає

`Bool` — чи є результат помилкою.

### Приклад

```try
let r = Result.err("x");
print(r.isErr());  // true
```
