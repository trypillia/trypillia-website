{
  "title": "File.write",
  "layout": "brand-docs",
  "order": 29,
  "section": "stdlib",
  "module": "File",
  "method": "write",
  "slug": "write"
}
## File.write

```try
File.write(content: String) -> Result
```

Записує рядок у відкритий файл і повертає `Result`.

### Параметри

| Параметр | Опис |
| --- | --- |
| `content: String` | Дані для запису. |

### Повертає

`Result` — `Ok(true)` або `Err`.

### Приклад

```try
let f = File.open("data.txt", "w").unwrap();
f.write("рядок");
f.close();
```
