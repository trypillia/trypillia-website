{
  "title": "WeakRef.init",
  "layout": "brand-docs",
  "order": 122,
  "section": "stdlib",
  "module": "WeakRef",
  "method": "init",
  "slug": "init"
}
## WeakRef.init

```try
WeakRef(ref: Any) -> WeakRef
```

Конструктор слабкого посилання; викликається як `WeakRef(...)`. Слабке посилання не заважає збирачу сміття звільнити об'єкт.

### Параметри

| Параметр | Опис |
| --- | --- |
| `ref: Any` | Об'єкт, на який створюється слабке посилання. |

### Повертає

`WeakRef` — нове слабке посилання.

### Приклад

```try
let data = [1, 2, 3];
let weak = WeakRef(data);
print(weak.lock());  // [1, 2, 3]
```
