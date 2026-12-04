{
  "title": "MockResult.ok",
  "layout": "brand-docs",
  "order": 56,
  "section": "stdlib",
  "module": "MockResult",
  "method": "ok",
  "slug": "ok"
}
## MockResult.ok

```try
MockResult.ok(value: Any) -> MockResult
```

Створює успішний тестовий результат із заданим значенням. Це тест-дублер `Result.ok`, який працює без реального ВМ.

### Параметри

| Параметр | Опис |
| --- | --- |
| `value: Any` | Значення успішного результату. |

### Повертає

`MockResult` — успішний тестовий результат.

### Приклад

```try
let r = MockResult.ok(42);
print(r.isOk());    // true
print(r.unwrap());  // 42
```
