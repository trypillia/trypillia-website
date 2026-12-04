{
  "title": "WeakRef.lock",
  "layout": "brand-docs",
  "order": 123,
  "section": "stdlib",
  "module": "WeakRef",
  "method": "lock",
  "slug": "lock"
}
## WeakRef.lock

```try
WeakRef.lock() -> Any
```

Повертає об'єкт, на який вказує посилання, або `nil`, якщо його вже зібрано збирачем сміття.

### Повертає

`Any` — об'єкт або `nil`.

### Приклад

```try
let weak = WeakRef([1, 2]);
let obj = weak.lock();
print(obj);  // [1, 2]
```
