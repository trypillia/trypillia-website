{
  "title": "List.pop",
  "layout": "brand-docs",
  "order": 40,
  "section": "stdlib",
  "module": "List",
  "method": "pop",
  "slug": "pop"
}
## List.pop

```try
List.pop() -> Any
```

Видаляє та повертає останній елемент списку. Повертає `nil`, якщо список порожній.

### Повертає

`Any` — видалений елемент або `nil`.

### Приклад

```try
let nums = [1, 2, 3];
print(nums.pop());  // 3
print(nums);        // [1, 2]
```
