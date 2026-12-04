{
  "title": "Result.err",
  "layout": "brand-docs",
  "order": 73,
  "section": "stdlib",
  "module": "Result",
  "method": "err",
  "slug": "err"
}
## Result.err

```try
Result.err(error: Any) -> Result
```

Створює результат-помилку із заданим значенням помилки.

### Параметри

| Параметр | Опис |
| --- | --- |
| `error: Any` | Значення помилки. |

### Повертає

`Result` — результат-помилка.

### Приклад

```try
let r = Result.err("Збій");
print(r.isErr());      // true
print(r.unwrapErr());  // Збій
```
