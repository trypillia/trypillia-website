{
  "title": "String.endsWith",
  "layout": "brand-docs",
  "order": 85,
  "section": "stdlib",
  "module": "String",
  "method": "endsWith",
  "slug": "endsWith"
}
## String.endsWith

```try
String.endsWith(suffix: String) -> Bool
```

Повертає `true`, якщо рядок закінчується заданим суфіксом.

### Параметри

| Параметр | Опис |
| --- | --- |
| `suffix: String` | Суфікс для перевірки. |

### Повертає

`Bool` — чи закінчується рядок суфіксом.

### Приклад

```try
print("hello".endsWith("lo"));  // true
```
