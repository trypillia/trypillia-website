{
  "title": "describe",
  "layout": "brand-docs",
  "order": 114,
  "section": "stdlib",
  "module": "Test",
  "method": "describe",
  "slug": "describe"
}
## describe

```try
describe(name: String, fn: Function) -> Void
```

Групує повʼязані тести під спільною назвою.

### Параметри

| Параметр | Опис |
| --- | --- |
| `name: String` | Назва групи. |
| `fn: Function` | Функція з тестами. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
describe("математика", fn() {
  it("додавання", fn() { assertEq(1 + 1, 2); });
});
```
