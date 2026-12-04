{
  "title": "OS.cwd",
  "layout": "brand-docs",
  "order": 60,
  "section": "stdlib",
  "module": "OS",
  "method": "cwd",
  "slug": "cwd"
}
## OS.cwd

```try
OS.cwd() -> Result
```

Повертає поточний робочий каталог у вигляді `Result`.

### Повертає

`Result` — `Ok(String)` зі шляхом.

### Приклад

```try
print(OS.cwd().unwrap());
```
