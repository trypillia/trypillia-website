{
  "title": "Crypto.base64Encode",
  "layout": "brand-docs",
  "order": 20,
  "section": "stdlib",
  "module": "Crypto",
  "method": "base64Encode",
  "slug": "base64Encode"
}
## Crypto.base64Encode

```try
Crypto.base64Encode(input: String) -> Result
```

Кодує вхідний рядок у Base64.

### Параметри

| Параметр | Опис |
| --- | --- |
| `input: String` | Дані для кодування. |

### Повертає

`Result` — `Ok(String)` із закодованим рядком.

### Приклад

```try
print(Crypto.base64Encode("привіт").unwrap());
```
