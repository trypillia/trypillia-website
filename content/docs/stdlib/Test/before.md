{
  "title": "before",
  "layout": "brand-docs",
  "order": 112,
  "section": "stdlib",
  "module": "Test",
  "method": "before",
  "slug": "before"
}
## before

```try
before(fn: Function) -> Void
```

Реєструє функцію, яка виконується один раз перед усіма тестами.

### Параметри

| Параметр | Опис |
| --- | --- |
| `fn: Function` | Функція підготовки. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
before(fn() { print("старт"); });
```
