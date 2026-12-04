{
  "title": "WebSocket.send",
  "layout": "brand-docs",
  "order": 126,
  "section": "stdlib",
  "module": "WebSocket",
  "method": "send",
  "slug": "send"
}
## WebSocket.send

```try
WebSocket.send(message: String) -> Result
```

Надсилає текстове повідомлення через зʼєднання WebSocket.

### Параметри

| Параметр | Опис |
| --- | --- |
| `message: String` | Повідомлення для надсилання. |

### Повертає

`Result` — `Ok(true)` або `Err`.

### Приклад

```try
client.send("привіт");
```
