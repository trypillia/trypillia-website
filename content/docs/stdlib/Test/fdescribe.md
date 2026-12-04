{
  "title": "fdescribe",
  "layout": "brand-docs",
  "order": 115,
  "section": "stdlib",
  "module": "Test",
  "method": "fdescribe",
  "slug": "fdescribe"
}
## fdescribe

```try
fdescribe(name: String, fn: Function) -> Void
```

Фокусує групу тестів: виконуються лише сфокусовані групи.

### Параметри

| Параметр | Опис |
| --- | --- |
| `name: String` | Назва групи. |
| `fn: Function` | Функція з тестами. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
fdescribe("лише ця група", fn() {
  it("тест", fn() { assert(true); });
});
```
