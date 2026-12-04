{
  "title": "it",
  "layout": "brand-docs",
  "order": 117,
  "section": "stdlib",
  "module": "Test",
  "method": "it",
  "slug": "it"
}
## it

```try
it(name: String, fn: Function) -> Void
```

Оголошує окремий тест-кейс.

### Параметри

| Параметр | Опис |
| --- | --- |
| `name: String` | Назва тесту. |
| `fn: Function` | Тіло тесту. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
it("працює", fn() { assert(true); });
```
