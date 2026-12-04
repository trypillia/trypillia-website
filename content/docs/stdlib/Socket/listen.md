{
  "title": "Socket.listen",
  "layout": "brand-docs",
  "order": 82,
  "section": "stdlib",
  "module": "Socket",
  "method": "listen",
  "slug": "listen"
}
## Socket.listen

```try
Socket.listen(port: Int) -> Result
```

Створює серверний сокет, що слухає вхідні зʼєднання на заданому порту.

### Параметри

| Параметр | Опис |
| --- | --- |
| `port: Int` | Порт для прослуховування. |

### Повертає

`Result` — `Ok(Socket)` (сервер) або `Err`.

### Приклад

```try
let server = Socket.listen(8080).unwrap();
let client = server.accept();
```
