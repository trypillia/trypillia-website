{
  "title": "Map.set",
  "layout": "brand-docs",
  "order": 47,
  "section": "stdlib",
  "module": "Map",
  "method": "set",
  "slug": "set"
}
## Map.set

```try
Map.set(key: Any, value: Any) -> Any
```

Встановлює значення за ключем і повертає це значення.

### Параметри

| Параметр | Опис |
| --- | --- |
| `key: Any` | Ключ. |
| `value: Any` | Значення, яке треба зберегти. |

### Повертає

`Any` — збережене значення.

### Приклад

```try
let m = {};
m.set("a", 1);
print(m["a"]);  // 1
```
