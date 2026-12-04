{
  "title": "Terminal.readChar",
  "layout": "brand-docs",
  "order": 102,
  "section": "stdlib",
  "module": "Terminal",
  "method": "readChar",
  "slug": "readChar"
}
## Terminal.readChar

```try
Terminal.readChar() -> String
```

Зчитує один символ із термінала. Повертає `nil`, якщо ввід недоступний.

### Повертає

`String` — зчитаний символ або `nil`.

### Приклад

```try
Terminal.enableRawMode();
let c = Terminal.readChar();
print(c);
```
