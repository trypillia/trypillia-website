{
  "title": "Promise.then",
  "layout": "brand-docs",
  "order": 65,
  "section": "stdlib",
  "module": "Promise",
  "method": "then",
  "slug": "then"
}
## Promise.then

```try
Promise.then(onFulfilled: Function, onRejected: Function) -> Promise
```

Додає обробники результату промісу та повертає новий проміс для ланцюжків.

### Параметри

| Параметр | Опис |
| --- | --- |
| `onFulfilled: Function` | Обробник успішного значення. |
| `onRejected: Function` | Обробник помилки (необовʼязково). |

### Повертає

`Promise` — новий проміс.

### Приклад

```try
let p = Promise(fn(resolve, reject) { resolve(1); });
p.then(fn(value) { print(value); });
```
