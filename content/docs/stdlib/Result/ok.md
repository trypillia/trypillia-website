{
  "title": "Result.ok",
  "layout": "brand-docs",
  "order": 76,
  "section": "stdlib",
  "module": "Result",
  "method": "ok",
  "slug": "ok"
}
## Result.ok

```try
Result.ok(value: Any) -> Result
```

Створює успішний результат із заданим значенням.

### Параметри

| Параметр | Опис |
| --- | --- |
| `value: Any` | Значення успішного результату. |

### Повертає

`Result` — успішний результат.

### Приклад

```try
let r = Result.ok(42);
print(r.isOk());    // true
print(r.unwrap());  // 42
```
