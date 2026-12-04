{
  "title": "Time.sleep",
  "layout": "brand-docs",
  "order": 121,
  "section": "stdlib",
  "module": "Time",
  "method": "sleep",
  "slug": "sleep"
}
## Time.sleep

```try
Time.sleep(ms: Number) -> Void
```

Призупиняє виконання програми на задану кількість мілісекунд.

### Параметри

| Параметр | Опис |
| --- | --- |
| `ms: Number` | Тривалість паузи в мілісекундах. |

### Повертає

`Void` — нічого не повертає.

### Приклад

```try
print("до");
Time.sleep(1000);
print("після");
```
