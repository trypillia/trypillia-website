{
  "title": "File.exists",
  "layout": "brand-docs",
  "order": 25,
  "section": "stdlib",
  "module": "File",
  "method": "exists",
  "slug": "exists"
}
## File.exists

```try
File.exists(path: String) -> Bool
```

Повертає `true`, якщо файл за вказаним шляхом існує.

### Параметри

| Параметр | Опис |
| --- | --- |
| `path: String` | Шлях до файлу. |

### Повертає

`Bool` — чи існує файл.

### Приклад

```try
print(File.exists("data.txt"));
```
