{
  "title": "Regex.replace",
  "layout": "brand-docs",
  "order": 71,
  "section": "stdlib",
  "module": "Regex",
  "method": "replace",
  "slug": "replace"
}
## Regex.replace

```try
Regex.replace(pattern: String, text: String, replacement: String) -> String
```

Замінює всі збіги регулярного виразу в тексті на заданий рядок.

### Параметри

| Параметр | Опис |
| --- | --- |
| `pattern: String` | Регулярний вираз. |
| `text: String` | Вхідний текст. |
| `replacement: String` | Рядок-заміна. |

### Повертає

`String` — текст після заміни.

### Приклад

```try
print(Regex.replace("[0-9]+", "a1b2", "#"));  // a#b#
```
