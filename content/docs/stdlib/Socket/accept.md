{
  "title": "Socket.accept",
  "layout": "brand-docs",
  "order": 79,
  "section": "stdlib",
  "module": "Socket",
  "method": "accept",
  "slug": "accept"
}
## Socket.accept

```try
Socket.accept() -> Socket
```

Приймає вхідне зʼєднання на серверному сокеті та повертає новий сокет клієнта (або `nil`).

### Повертає

`Socket` — сокет клієнта або `nil`.

### Приклад

```try
let server = Socket.listen(8080).unwrap();
let client = server.accept();
```
