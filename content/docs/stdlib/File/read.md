{
  "title": "File.read",
  "layout": "brand-docs",
  "order": 27,
  "section": "stdlib",
  "module": "File",
  "method": "read",
  "slug": "read"
}
## File.read

```try
File.read() -> Result
```

Читає весь вміст відкритого файлу та повертає його як `Result`.

### Повертає

`Result` — `Ok(String)` із вмістом або `Err`.

### Приклад

```try
let f = File.open("data.txt", "r").unwrap();
print(f.read().unwrap());
f.close();
```
