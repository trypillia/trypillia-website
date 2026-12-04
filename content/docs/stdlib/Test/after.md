{
  "title": "after",
  "layout": "brand-docs",
  "order": 106,
  "section": "stdlib",
  "module": "Test",
  "method": "after",
  "slug": "after"
}
## after

```try
after(fn: Function) -> Void
```

Реєструє функцію, яка виконується один раз після всіх тестів.

### Параметри

| Параметр | Опис |
| --- | --- |
| `fn: Function` | Функція завершення. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
after(fn() { print("кінець"); });
```
