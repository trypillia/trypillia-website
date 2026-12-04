{
  "title": "Worker.send",
  "layout": "brand-docs",
  "order": 133,
  "section": "stdlib",
  "module": "Worker",
  "method": "send",
  "slug": "send"
}
## Worker.send

```try
Worker.send(message: String) -> Result
```

Надсилає повідомлення воркеру.

### Параметри

| Параметр | Опис |
| --- | --- |
| `message: String` | Повідомлення для воркера. |

### Повертає

`Result` — `Ok(true)` або `Err`.

### Приклад

```try
w.send("привіт");
```
