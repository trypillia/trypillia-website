{
  "title": "Random.choice",
  "layout": "brand-docs",
  "order": 66,
  "section": "stdlib",
  "module": "Random",
  "method": "choice",
  "slug": "choice"
}
## Random.choice

```try
Random.choice(list: List) -> Any
```

Повертає випадковий елемент зі списку. Повертає `nil`, якщо список порожній.

### Параметри

| Параметр | Опис |
| --- | --- |
| `list: List` | Список, з якого вибирається елемент. |

### Повертає

`Any` — випадковий елемент або `nil`.

### Приклад

```try
print(Random.choice(["a", "b", "c"]));
```
