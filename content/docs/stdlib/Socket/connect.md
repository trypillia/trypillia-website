{
  "title": "Socket.connect",
  "layout": "brand-docs",
  "order": 81,
  "section": "stdlib",
  "module": "Socket",
  "method": "connect",
  "slug": "connect"
}
## Socket.connect

```try
Socket.connect(host: String, port: Int) -> Result
```

Встановлює TCP-зʼєднання із заданим хостом і портом.

### Параметри

| Параметр | Опис |
| --- | --- |
| `host: String` | Адреса хоста. |
| `port: Int` | Номер порту. |

### Повертає

`Result` — `Ok(Socket)` або `Err`.

### Приклад

```try
let sock = Socket.connect("localhost", 8080).unwrap();
sock.send("привіт");
sock.close();
```
