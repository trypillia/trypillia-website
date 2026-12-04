{
  "title": "WebSocketServer.accept",
  "layout": "brand-docs",
  "order": 127,
  "section": "stdlib",
  "module": "WebSocketServer",
  "method": "accept",
  "slug": "accept"
}
## WebSocketServer.accept

```try
WebSocketServer.accept() -> Result
```

Приймає клієнтське зʼєднання та виконує рукостискання WebSocket.

### Повертає

`Result` — `Ok(WebSocket)` або `Err`.

### Приклад

```try
let client = server.accept().unwrap();
print(client.recv().unwrap());
```
