{
  "title": "Worker.create",
  "layout": "brand-docs",
  "order": 129,
  "section": "stdlib",
  "module": "Worker",
  "method": "create",
  "slug": "create"
}
## Worker.create

```try
Worker.create(scriptPath: String) -> Result
```

Запускає скрипт Trypillia у новому потоці й повертає обʼєкт воркера для обміну повідомленнями.

### Параметри

| Параметр | Опис |
| --- | --- |
| `scriptPath: String` | Шлях до скрипта воркера. |

### Повертає

`Result` — `Ok(Worker)` або `Err`.

### Приклад

```try
let w = Worker.create("worker.try").unwrap();
w.send("завдання");
```
