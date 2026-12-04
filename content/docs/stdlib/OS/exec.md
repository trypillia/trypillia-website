{
  "title": "OS.exec",
  "layout": "brand-docs",
  "order": 61,
  "section": "stdlib",
  "module": "OS",
  "method": "exec",
  "slug": "exec"
}
## OS.exec

```try
OS.exec(cmd: String) -> Result
```

Виконує команду оболонки та повертає її стандартний вивід у вигляді `Result`.

### Параметри

| Параметр | Опис |
| --- | --- |
| `cmd: String` | Команда для виконання. |

### Повертає

`Result` — `Ok(String)` з виводом або `Err`.

### Приклад

```try
let out = OS.exec("echo привіт").unwrap();
print(out);
```
