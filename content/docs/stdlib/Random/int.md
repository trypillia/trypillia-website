{
  "title": "Random.int",
  "layout": "brand-docs",
  "order": 68,
  "section": "stdlib",
  "module": "Random",
  "method": "int",
  "slug": "int"
}
## Random.int

```try
Random.int(min: Int, max: Int) -> Int
```

Повертає випадкове ціле число в діапазоні від `min` до `max` включно.

### Параметри

| Параметр | Опис |
| --- | --- |
| `min: Int` | Нижня межа (включно). |
| `max: Int` | Верхня межа (включно). |

### Повертає

`Int` — випадкове ціле.

### Приклад

```try
print(Random.int(1, 6));  // напр. 4
```
