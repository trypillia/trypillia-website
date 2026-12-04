{
  "title": "OS.getEnv",
  "layout": "brand-docs",
  "order": 63,
  "section": "stdlib",
  "module": "OS",
  "method": "getEnv",
  "slug": "getEnv"
}
## OS.getEnv

```try
OS.getEnv(name: String) -> Result
```

Повертає значення змінної середовища у вигляді `Result`. Якщо змінної немає — результат-помилка.

### Параметри

| Параметр | Опис |
| --- | --- |
| `name: String` | Назва змінної середовища. |

### Повертає

`Result` — `Ok(String)` зі значенням або `Err`.

### Приклад

```try
let home = OS.getEnv("HOME").unwrap();
print(home);
```
