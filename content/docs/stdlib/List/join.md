{
  "title": "List.join",
  "layout": "brand-docs",
  "order": 37,
  "section": "stdlib",
  "module": "List",
  "method": "join",
  "slug": "join"
}
## List.join

```try
List.join(separator: String) -> String
```

Об'єднує елементи списку в рядок, розділяючи їх заданим роздільником.

### Параметри

| Параметр | Опис |
| --- | --- |
| `separator: String` | Роздільник між елементами. |

### Повертає

`String` — об'єднаний рядок.

### Приклад

```try
print([1, 2, 3].join("-"));  // 1-2-3
```
