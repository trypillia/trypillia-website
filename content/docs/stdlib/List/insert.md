{
  "title": "List.insert",
  "layout": "brand-docs",
  "order": 36,
  "section": "stdlib",
  "module": "List",
  "method": "insert",
  "slug": "insert"
}
## List.insert

```try
List.insert(index: Int, item: Any) -> List
```

Вставляє елемент за заданим індексом і повертає список.

### Параметри

| Параметр | Опис |
| --- | --- |
| `index: Int` | Індекс, за яким вставити елемент. |
| `item: Any` | Елемент для вставки. |

### Повертає

`List` — змінений список.

### Приклад

```try
let nums = [1, 3];
nums.insert(1, 2);
print(nums);  // [1, 2, 3]
```
