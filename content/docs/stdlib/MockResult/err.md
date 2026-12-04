{
  "title": "MockResult.err",
  "layout": "brand-docs",
  "order": 53,
  "section": "stdlib",
  "module": "MockResult",
  "method": "err",
  "slug": "err"
}
## MockResult.err

```try
MockResult.err(error: Any) -> MockResult
```

Створює тестовий результат-помилку із заданим значенням помилки. Це тест-дублер `Result.err`, який працює без реального ВМ.

### Параметри

| Параметр | Опис |
| --- | --- |
| `error: Any` | Значення помилки. |

### Повертає

`MockResult` — результат-помилка.

### Приклад

```try
let r = MockResult.err("Збій");
print(r.isErr());      // true
print(r.unwrapErr());  // Збій
```
