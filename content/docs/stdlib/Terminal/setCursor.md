{
  "title": "Terminal.setCursor",
  "layout": "brand-docs",
  "order": 104,
  "section": "stdlib",
  "module": "Terminal",
  "method": "setCursor",
  "slug": "setCursor"
}
## Terminal.setCursor

```try
Terminal.setCursor(x: Int, y: Int) -> Void
```

Переміщує курсор у задану позицію (стовпець `x`, рядок `y`).

### Параметри

| Параметр | Опис |
| --- | --- |
| `x: Int` | Номер стовпця. |
| `y: Int` | Номер рядка. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
Terminal.setCursor(1, 1);
```
