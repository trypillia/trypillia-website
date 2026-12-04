{
  "title": "String.startsWith",
  "layout": "brand-docs",
  "order": 91,
  "section": "stdlib",
  "module": "String",
  "method": "startsWith",
  "slug": "startsWith"
}
## String.startsWith

```try
String.startsWith(prefix: String) -> Bool
```

Повертає `true`, якщо рядок починається із заданого префікса.

### Параметри

| Параметр | Опис |
| --- | --- |
| `prefix: String` | Префікс для перевірки. |

### Повертає

`Bool` — чи починається рядок із префікса.

### Приклад

```try
print("hello".startsWith("he"));  // true
```
