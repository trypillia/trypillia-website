{
  "title": "Terminal.color",
  "layout": "brand-docs",
  "order": 98,
  "section": "stdlib",
  "module": "Terminal",
  "method": "color",
  "slug": "color"
}
## Terminal.color

```try
Terminal.color(name: String) -> Void
```

Встановлює колір подальшого тексту. Доступні кольори: black, red, green, yellow, blue, magenta, cyan, white, gray.

### Параметри

| Параметр | Опис |
| --- | --- |
| `name: String` | Назва кольору. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
Terminal.color("red");
print("Помилка!");
Terminal.reset();
```
