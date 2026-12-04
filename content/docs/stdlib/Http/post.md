{
  "title": "Http.post",
  "layout": "brand-docs",
  "order": 31,
  "section": "stdlib",
  "module": "Http",
  "method": "post",
  "slug": "post"
}
## Http.post

```try
Http.post(url: String, body: String) -> Result
```

Виконує HTTP(S) POST-запит із заданим тілом (тип вмісту — JSON) і повертає відповідь у вигляді `Result`.

### Параметри

| Параметр | Опис |
| --- | --- |
| `url: String` | Адреса ресурсу. |
| `body: String` | Тіло запиту. |

### Повертає

`Result` — `Ok(String)` із тілом відповіді або `Err`.

### Приклад

```try
let resp = Http.post("https://example.com/api", "{\\"a\\":1}").unwrap();
print(resp);
```
