{
  "title": "List.filter",
  "layout": "brand-docs",
  "order": 34,
  "section": "stdlib",
  "module": "List",
  "method": "filter",
  "slug": "filter"
}
## List.filter

```try
List.filter(callback: Function) -> List
```

Створює новий список з елементів, для яких функція-предикат повертає істинне значення.

### Параметри

| Параметр | Опис |
| --- | --- |
| `callback: Function` | Предикат, що повертає `true` для елементів, які треба зберегти. |

### Повертає

`List` — відфільтрований список.

### Приклад

```try
let evens = [1, 2, 3, 4].filter(fn(x) { return x % 2 == 0; });
print(evens);  // [2, 4]
```
