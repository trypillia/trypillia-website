{
  "title": "Promise",
  "layout": "brand-docs",
  "order": 64,
  "section": "stdlib",
  "module": "Promise",
  "method": "Promise",
  "slug": "Promise"
}
## Promise

```try
Promise(executor: Function) -> Promise
```

Створює проміс. Функція-виконавець отримує два аргументи — `resolve` і `reject`, якими завершують проміс успіхом або помилкою.

### Параметри

| Параметр | Опис |
| --- | --- |
| `executor: Function` | Функція `fn(resolve, reject)`, що запускає асинхронну роботу. |

### Повертає

`Promise` — новий проміс.

### Приклад

```try
let p = Promise(fn(resolve, reject) {
  resolve(42);
});
```
