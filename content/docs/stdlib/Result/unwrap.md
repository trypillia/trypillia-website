{
  "title": "Result.unwrap",
  "layout": "brand-docs",
  "order": 77,
  "section": "stdlib",
  "module": "Result",
  "method": "unwrap",
  "slug": "unwrap"
}
## Result.unwrap

```try
Result.unwrap() -> Any
```

Повертає значення успішного результату. Якщо результат — помилка, програма аварійно завершується.

### Повертає

`Any` — значення успішного результату.

### Приклад

```try
let r = Result.ok("готово");
print(r.unwrap());  // готово
```
