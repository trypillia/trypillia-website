{
  "title": "afterEach",
  "layout": "brand-docs",
  "order": 107,
  "section": "stdlib",
  "module": "Test",
  "method": "afterEach",
  "slug": "afterEach"
}
## afterEach

```try
afterEach(fn: Function) -> Void
```

Реєструє функцію, яка виконується після кожного тесту.

### Параметри

| Параметр | Опис |
| --- | --- |
| `fn: Function` | Функція очищення. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
afterEach(fn() { print("після тесту"); });
```
