{
  "title": "List.map",
  "layout": "brand-docs",
  "order": 39,
  "section": "stdlib",
  "module": "List",
  "method": "map",
  "slug": "map"
}
## List.map

```try
List.map(callback: Function) -> List
```

Створює новий список, застосувавши функцію до кожного елемента.

### Параметри

| Параметр | Опис |
| --- | --- |
| `callback: Function` | Функція, що отримує елемент і повертає нове значення. |

### Повертає

`List` — новий список результатів.

### Приклад

```try
let doubled = [1, 2, 3].map(fn(x) { return x * 2; });
print(doubled);  // [2, 4, 6]
```
