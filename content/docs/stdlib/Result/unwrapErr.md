{
  "title": "Result.unwrapErr",
  "layout": "brand-docs",
  "order": 78,
  "section": "stdlib",
  "module": "Result",
  "method": "unwrapErr",
  "slug": "unwrapErr"
}
## Result.unwrapErr

```try
Result.unwrapErr() -> Any
```

Повертає значення помилки. Якщо результат успішний, програма аварійно завершується.

### Повертає

`Any` — значення помилки.

### Приклад

```try
let r = Result.err("проблема");
print(r.unwrapErr());  // проблема
```
