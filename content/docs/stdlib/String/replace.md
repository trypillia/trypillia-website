{
  "title": "String.replace",
  "layout": "brand-docs",
  "order": 89,
  "section": "stdlib",
  "module": "String",
  "method": "replace",
  "slug": "replace"
}
## String.replace

```try
String.replace(search: String, replacement: String) -> String
```

Повертає новий рядок, у якому всі входження `search` замінено на `replacement`.

### Параметри

| Параметр | Опис |
| --- | --- |
| `search: String` | Підрядок для пошуку. |
| `replacement: String` | Рядок-заміна. |

### Повертає

`String` — рядок після заміни.

### Приклад

```try
print("a-b-c".replace("-", "+"));  // a+b+c
```
