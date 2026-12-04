{
  "title": "File.close",
  "layout": "brand-docs",
  "order": 24,
  "section": "stdlib",
  "module": "File",
  "method": "close",
  "slug": "close"
}
## File.close

```try
File.close() -> Result
```

Закриває відкритий файл і звільняє повʼязані ресурси.

### Повертає

`Result` — `Ok(true)` або `Err`.

### Приклад

```try
let f = File.open("data.txt", "r").unwrap();
f.close();
```
