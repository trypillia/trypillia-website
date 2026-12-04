{
  "title": "String.substring",
  "layout": "brand-docs",
  "order": 92,
  "section": "stdlib",
  "module": "String",
  "method": "substring",
  "slug": "substring"
}
## String.substring

```try
String.substring(start: Int, length: Int) -> String
```

Повертає підрядок, що починається з індексу `start` і має довжину `length`. Якщо `start` поза межами — повертається порожній рядок.

### Параметри

| Параметр | Опис |
| --- | --- |
| `start: Int` | Початковий індекс (з нуля). |
| `length: Int` | Кількість символів у підрядку. |

### Повертає

`String` — вилучений підрядок.

### Приклад

```try
print("hello".substring(1, 3));  // ell
```
