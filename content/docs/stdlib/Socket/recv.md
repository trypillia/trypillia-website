{
  "title": "Socket.recv",
  "layout": "brand-docs",
  "order": 83,
  "section": "stdlib",
  "module": "Socket",
  "method": "recv",
  "slug": "recv"
}
## Socket.recv

```try
Socket.recv() -> Result
```

Отримує дані із сокета.

### Повертає

`Result` — `Ok(String)` з даними або `Err`.

### Приклад

```try
let data = sock.recv().unwrap();
print(data);
```
