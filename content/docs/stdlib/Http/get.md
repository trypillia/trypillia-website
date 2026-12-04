{
  "title": "Http.get",
  "layout": "brand-docs",
  "order": 30,
  "section": "stdlib",
  "module": "Http",
  "method": "get",
  "slug": "get"
}
## Http.get

```try
Http.get(url: String) -> Result
```

Виконує HTTP(S) GET-запит і повертає тіло відповіді у вигляді `Result`.

### Параметри

| Параметр | Опис |
| --- | --- |
| `url: String` | Адреса ресурсу. |

### Повертає

`Result` — `Ok(String)` із тілом відповіді або `Err`.

### Приклад

```try
let body = Http.get("https://example.com").unwrap();
print(body);
```
