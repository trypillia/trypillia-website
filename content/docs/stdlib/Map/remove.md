{
  "title": "Map.remove",
  "layout": "brand-docs",
  "order": 46,
  "section": "stdlib",
  "module": "Map",
  "method": "remove",
  "slug": "remove"
}
## Map.remove

```try
Map.remove(key: Any) -> Any
```

Видаляє пару за ключем і повертає видалене значення. Повертає `nil`, якщо ключа немає.

### Параметри

| Параметр | Опис |
| --- | --- |
| `key: Any` | Ключ, який потрібно видалити. |

### Повертає

`Any` — видалене значення або `nil`.

### Приклад

```try
let m = {"a": 1, "b": 2};
print(m.remove("a"));  // 1
```
