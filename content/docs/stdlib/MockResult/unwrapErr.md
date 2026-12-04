{
  "title": "MockResult.unwrapErr",
  "layout": "brand-docs",
  "order": 58,
  "section": "stdlib",
  "module": "MockResult",
  "method": "unwrapErr",
  "slug": "unwrapErr"
}
## MockResult.unwrapErr

```try
MockResult.unwrapErr() -> Any
```

Повертає значення помилки тестового результату. Якщо результат успішний, викликає `failAssertion` з повідомленням про помилку.

### Повертає

`Any` — значення помилки.

### Приклад

```try
let r = MockResult.err("проблема");
print(r.unwrapErr());  // проблема
```
