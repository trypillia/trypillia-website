{
  "title": "MockResult.unwrap",
  "layout": "brand-docs",
  "order": 57,
  "section": "stdlib",
  "module": "MockResult",
  "method": "unwrap",
  "slug": "unwrap"
}
## MockResult.unwrap

```try
MockResult.unwrap() -> Any
```

Повертає значення успішного тестового результату. Якщо результат є помилкою, викликає `failAssertion` з повідомленням про помилку.

### Повертає

`Any` — значення успішного результату.

### Приклад

```try
let r = MockResult.ok("готово");
print(r.unwrap());  // готово
```
