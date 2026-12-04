{
  "title": "WebSocketServer.create",
  "layout": "brand-docs",
  "order": 128,
  "section": "stdlib",
  "module": "WebSocketServer",
  "method": "create",
  "slug": "create"
}
## WebSocketServer.create

```try
WebSocketServer.create(port: Int) -> Result
```

Створює сервер WebSocket, що слухає заданий порт.

### Параметри

| Параметр | Опис |
| --- | --- |
| `port: Int` | Порт для прослуховування. |

### Повертає

`Result` — `Ok(WebSocketServer)` або `Err`.

### Приклад

```try
let server = WebSocketServer.create(9000).unwrap();
let client = server.accept().unwrap();
```
