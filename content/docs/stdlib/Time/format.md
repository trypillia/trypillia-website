{
  "title": "Time.format",
  "layout": "brand-docs",
  "order": 119,
  "section": "stdlib",
  "module": "Time",
  "method": "format",
  "slug": "format"
}
## Time.format

```try
Time.format(timestamp: Number, format: String) -> String
```

Форматує мітку часу (секунди Unix) у рядок за заданим шаблоном локального часу.

### Параметри

| Параметр | Опис |
| --- | --- |
| `timestamp: Number` | Час у секундах Unix. |
| `format: String` | Рядок формату (напр. `%Y-%m-%d %H:%M:%S`). |

### Повертає

`String` — відформатований час.

### Приклад

```try
let t = Time.now();
print(Time.format(t, "%Y-%m-%d"));
```
