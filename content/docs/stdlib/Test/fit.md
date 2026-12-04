{
  "title": "fit",
  "layout": "brand-docs",
  "order": 116,
  "section": "stdlib",
  "module": "Test",
  "method": "fit",
  "slug": "fit"
}
## fit

```try
fit(name: String, fn: Function) -> Void
```

Фокусує окремий тест-кейс: виконуються лише сфокусовані тести.

### Параметри

| Параметр | Опис |
| --- | --- |
| `name: String` | Назва тесту. |
| `fn: Function` | Тіло тесту. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
fit("лише цей", fn() { assert(true); });
```
