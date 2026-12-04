{
  "title": "Worker.selfSend",
  "layout": "brand-docs",
  "order": 132,
  "section": "stdlib",
  "module": "Worker",
  "method": "selfSend",
  "slug": "selfSend"
}
## Worker.selfSend

```try
Worker.selfSend(message: String) -> Result
```

Надсилає повідомлення з потоку воркера назад у головний потік. Викликається лише всередині воркера.

### Параметри

| Параметр | Опис |
| --- | --- |
| `message: String` | Повідомлення для головного потоку. |

### Повертає

`Result` — `Ok(true)` або `Err`.

### Приклад

```try
Worker.selfSend("готово");
```
