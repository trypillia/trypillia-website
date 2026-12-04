{
  "title": "Worker.selfReceive",
  "layout": "brand-docs",
  "order": 131,
  "section": "stdlib",
  "module": "Worker",
  "method": "selfReceive",
  "slug": "selfReceive"
}
## Worker.selfReceive

```try
Worker.selfReceive() -> Result
```

Отримує повідомлення від головного потоку всередині воркера. Викликається лише всередині воркера.

### Повертає

`Result` — `Ok(String)` або `Err`.

### Приклад

```try
let task = Worker.selfReceive().unwrap();
print(task);
```
