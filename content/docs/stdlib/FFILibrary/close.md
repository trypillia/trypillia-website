{
  "title": "FFILibrary.close",
  "layout": "brand-docs",
  "order": 304,
  "section": "stdlib",
  "module": "FFILibrary",
  "method": "close",
  "slug": "close"
}
## FFILibrary.close

```try
FFILibrary.close() -> Result<Bool>
```

Закриває відкритий дескриптор динамічної бібліотеки (`dlclose` / `FreeLibrary`). Повторний виклик безпечний.

### Повертає

`Result<Bool>` — `Result.ok(true)` після закриття бібліотеки.

### Приклад

```try
let lib = FFI.open("libm.so.6").value;
lib.close();
```
