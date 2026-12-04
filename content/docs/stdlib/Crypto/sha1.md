{
  "title": "Crypto.sha1",
  "layout": "brand-docs",
  "order": 21,
  "section": "stdlib",
  "module": "Crypto",
  "method": "sha1",
  "slug": "sha1"
}
## Crypto.sha1

```try
Crypto.sha1(input: String) -> Result
```

Обчислює хеш SHA-1 вхідного рядка та повертає його у шістнадцятковому вигляді.

### Параметри

| Параметр | Опис |
| --- | --- |
| `input: String` | Дані для хешування. |

### Повертає

`Result` — `Ok(String)` із хешем.

### Приклад

```try
print(Crypto.sha1("привіт").unwrap());
```
