{
  "title": "List.remove",
  "layout": "brand-docs",
  "order": 42,
  "section": "stdlib",
  "module": "List",
  "method": "remove",
  "slug": "remove"
}
## List.remove

```try
List.remove(index: Int) -> Any
```

Видаляє елемент за заданим індексом і повертає його. Повертає `nil`, якщо індекс поза межами.

### Параметри

| Параметр | Опис |
| --- | --- |
| `index: Int` | Індекс елемента, який потрібно видалити. |

### Повертає

`Any` — видалений елемент або `nil`.

### Приклад

```try
let nums = [1, 2, 3];
print(nums.remove(1));  // 2
print(nums);            // [1, 3]
```
