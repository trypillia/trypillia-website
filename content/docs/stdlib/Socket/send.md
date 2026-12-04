{
  "title": "Socket.send",
  "layout": "brand-docs",
  "order": 84,
  "section": "stdlib",
  "module": "Socket",
  "method": "send",
  "slug": "send"
}
## Socket.send

```try
Socket.send(data: String) -> Result
```

Надсилає дані через сокет.

### Параметри

| Параметр | Опис |
| --- | --- |
| `data: String` | Дані для надсилання. |

### Повертає

`Result` — `Ok(true)` або `Err`.

### Приклад

```try
sock.send("дані");
```
