{
  "title": "Map.has",
  "layout": "brand-docs",
  "order": 44,
  "section": "stdlib",
  "module": "Map",
  "method": "has",
  "slug": "has"
}
## Map.has

```try
Map.has(key: Any) -> Bool
```

Повертає `true`, якщо у словнику існує заданий ключ.

### Параметри

| Параметр | Опис |
| --- | --- |
| `key: Any` | Ключ для перевірки. |

### Повертає

`Bool` — чи існує ключ.

### Приклад

```try
let m = {"a": 1};
print(m.has("a"));  // true
```
