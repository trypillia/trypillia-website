{
  "title": "WebSocket.recv",
  "layout": "brand-docs",
  "order": 125,
  "section": "stdlib",
  "module": "WebSocket",
  "method": "recv",
  "slug": "recv"
}
## WebSocket.recv

```try
WebSocket.recv() -> Result
```

Отримує повідомлення зі зʼєднання WebSocket.

### Повертає

`Result` — `Ok(String)` або `Err`.

### Приклад

```try
let msg = client.recv().unwrap();
print(msg);
```
