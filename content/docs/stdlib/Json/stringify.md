{
  "title": "Json.stringify",
  "layout": "brand-docs",
  "order": 33,
  "section": "stdlib",
  "module": "Json",
  "method": "stringify",
  "slug": "stringify"
}
## Json.stringify

```try
Json.stringify(value: Any, indent: Int) -> String
```

Перетворює значення на рядок JSON. Необовʼязковий аргумент `indent` вмикає форматований вивід із заданим відступом.

### Параметри

| Параметр | Опис |
| --- | --- |
| `value: Any` | Значення для серіалізації. |
| `indent: Int` | Кількість пробілів відступу (необовʼязково). |

### Повертає

`String` — рядок JSON.

### Приклад

```try
let data = {"name": "Trypillia", "year": 2024};
print(Json.stringify(data, 2));
```
