{
  "title": "File.remove",
  "layout": "brand-docs",
  "order": 28,
  "section": "stdlib",
  "module": "File",
  "method": "remove",
  "slug": "remove"
}
## File.remove

```try
File.remove(path: String) -> Bool
```

Видаляє файл за вказаним шляхом. Повертає `false`, якщо файл відсутній.

### Параметри

| Параметр | Опис |
| --- | --- |
| `path: String` | Шлях до файлу. |

### Повертає

`Bool` — чи було видалено файл.

### Приклад

```try
File.remove("data.txt");
```
