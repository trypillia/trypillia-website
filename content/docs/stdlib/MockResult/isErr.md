{
  "title": "MockResult.isErr",
  "layout": "brand-docs",
  "order": 54,
  "section": "stdlib",
  "module": "MockResult",
  "method": "isErr",
  "slug": "isErr"
}
## MockResult.isErr

```try
MockResult.isErr() -> Bool
```

Повертає `true`, якщо тестовий результат є помилкою.

### Повертає

`Bool` — чи є результат помилкою.

### Приклад

```try
let r = MockResult.err("x");
print(r.isErr());  // true
```
