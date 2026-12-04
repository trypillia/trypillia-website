{
  "title": "Regex.match",
  "layout": "brand-docs",
  "order": 70,
  "section": "stdlib",
  "module": "Regex",
  "method": "match",
  "slug": "match"
}
## Regex.match

```try
Regex.match(pattern: String, text: String) -> List
```

Повертає список зі знайденим збігом і групами захоплення, або `nil`, якщо збігу немає.

### Параметри

| Параметр | Опис |
| --- | --- |
| `pattern: String` | Регулярний вираз. |
| `text: String` | Текст для пошуку. |

### Повертає

`List` — повний збіг та групи, або `nil`.

### Приклад

```try
print(Regex.match("([a-z]+)([0-9]+)", "abc123"));
```
