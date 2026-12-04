{
  "title": "OS.exit",
  "layout": "brand-docs",
  "order": 62,
  "section": "stdlib",
  "module": "OS",
  "method": "exit",
  "slug": "exit"
}
## OS.exit

```try
OS.exit(code: Int) -> Void
```

Негайно завершує програму із заданим кодом виходу (за замовчуванням 0).

### Параметри

| Параметр | Опис |
| --- | --- |
| `code: Int` | Код виходу (необов'язковий). |

### Повертає

`Void` — не повертає керування.

### Приклад

```try
OS.exit(1);
```
