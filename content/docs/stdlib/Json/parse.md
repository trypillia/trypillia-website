{
  "title": "Json.parse",
  "layout": "brand-docs",
  "order": 32,
  "section": "stdlib",
  "module": "Json",
  "method": "parse",
  "slug": "parse"
}
## Json.parse

```try
Json.parse(text: String) -> Any
```

Розбирає рядок JSON і повертає відповідне значення (список, словник, число, рядок, булеве значення або `nil`).

### Параметри

| Параметр | Опис |
| --- | --- |
| `text: String` | Рядок JSON для розбору. |

### Повертає

`Any` — розібране значення.

### Приклад

```try
let obj = Json.parse("{\\"a\\": 1}");
print(obj["a"]);  // 1
```
