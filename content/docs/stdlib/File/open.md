{
  "title": "File.open",
  "layout": "brand-docs",
  "order": 26,
  "section": "stdlib",
  "module": "File",
  "method": "open",
  "slug": "open"
}
## File.open

```try
File.open(path: String, mode: String) -> Result
```

Відкриває файл і повертає `Result` з обʼєктом файлу. Режим: "r" (читання), "w" (запис), "a" (додавання), "rw". За замовчуванням "r".

### Параметри

| Параметр | Опис |
| --- | --- |
| `path: String` | Шлях до файлу. |
| `mode: String` | Режим відкриття (необовʼязково). |

### Повертає

`Result` — `Ok(File)` або `Err`.

### Приклад

```try
let f = File.open("data.txt", "w").unwrap();
f.write("привіт");
f.close();
```
