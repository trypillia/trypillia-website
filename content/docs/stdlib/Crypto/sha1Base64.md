{
  "title": "Crypto.sha1Base64",
  "layout": "brand-docs",
  "order": 22,
  "section": "stdlib",
  "module": "Crypto",
  "method": "sha1Base64",
  "slug": "sha1Base64"
}
## Crypto.sha1Base64

```try
Crypto.sha1Base64(input: String) -> Result
```

Обчислює хеш SHA-1 і повертає його у кодуванні Base64.

### Параметри

| Параметр | Опис |
| --- | --- |
| `input: String` | Дані для хешування. |

### Повертає

`Result` — `Ok(String)` із хешем у Base64.

### Приклад

```try
print(Crypto.sha1Base64("привіт").unwrap());
```
