{
  "title": "List.forEach",
  "layout": "brand-docs",
  "order": 35,
  "section": "stdlib",
  "module": "List",
  "method": "forEach",
  "slug": "forEach"
}
## List.forEach

```try
List.forEach(callback: Function) -> Void
```

Виконує задану функцію один раз для кожного елемента списку.

### Параметри

| Параметр | Опис |
| --- | --- |
| `callback: Function` | Функція, що викликається для кожного елемента. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
[1, 2, 3].forEach(fn(x) { print(x); });
```
