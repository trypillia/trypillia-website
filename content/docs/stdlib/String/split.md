{
  "title": "String.split",
  "layout": "brand-docs",
  "order": 90,
  "section": "stdlib",
  "module": "String",
  "method": "split",
  "slug": "split"
}
## String.split

```try
String.split(separator: String) -> List
```

Розбиває рядок на список підрядків за заданим роздільником.

### Параметри

| Параметр | Опис |
| --- | --- |
| `separator: String` | Роздільник між елементами. |

### Повертає

`List` — список підрядків.

### Приклад

```try
print("a,b,c".split(","));  // [a, b, c]
```
