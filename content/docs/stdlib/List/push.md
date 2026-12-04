{
  "title": "List.push",
  "layout": "brand-docs",
  "order": 41,
  "section": "stdlib",
  "module": "List",
  "method": "push",
  "slug": "push"
}
## List.push

```try
List.push(item: Any) -> List
```

Додає елемент у кінець списку та повертає змінений список.

### Параметри

| Параметр | Опис |
| --- | --- |
| `item: Any` | Елемент, який потрібно додати. |

### Повертає

`List` — змінений список.

### Приклад

```try
let nums = [1, 2];
nums.push(3);
print(nums);  // [1, 2, 3]
```
