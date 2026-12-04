{
  "title": "FFI.nullPointer",
  "layout": "brand-docs",
  "order": 301,
  "section": "stdlib",
  "module": "FFI",
  "method": "nullPointer",
  "slug": "nullPointer"
}
## FFI.nullPointer

```try
FFI.nullPointer() -> FFIPointer
```

Повертає екземпляр `FFIPointer`, що відповідає нульовому вказівнику `NULL` (`0x0`). Зручно передавати у C-функції, які приймають необовʼязковий аргумент типу `"pointer"`.

### Повертає

`FFIPointer` — нульовий вказівник.

### Приклад

```try
let ptr = FFI.nullPointer();
print(ptr.isNull());   // true
print(ptr.address());  // 0
```
