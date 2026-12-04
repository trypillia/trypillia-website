{
  "title": "Worker.receive",
  "layout": "brand-docs",
  "order": 130,
  "section": "stdlib",
  "module": "Worker",
  "method": "receive",
  "slug": "receive"
}
## Worker.receive

```try
Worker.receive() -> Result
```

Отримує повідомлення від воркера.

### Повертає

`Result` — `Ok(String)` або `Err`.

### Приклад

```try
let msg = w.receive().unwrap();
print(msg);
```
