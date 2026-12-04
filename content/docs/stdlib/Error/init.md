{
  "title": "Error.init",
  "layout": "brand-docs",
  "order": 23,
  "section": "stdlib",
  "module": "Error",
  "method": "init",
  "slug": "init"
}
## Error.init

```try
Error(message: String, code: Int) -> Error
```

Конструктор помилки; викликається як `Error(...)`. Обидва аргументи необов'язкові: типове повідомлення — "Unknown Error", типовий код — 0.

### Параметри

| Параметр | Опис |
| --- | --- |
| `message: String` | Текст помилки. |
| `code: Int` | Числовий код помилки. |

### Повертає

`Error` — новий об'єкт із полями `message` та `code`.

### Приклад

```try
let e = Error("Файл не знайдено", 404);
print(e.message);  // Файл не знайдено
print(e.code);     // 404
```
