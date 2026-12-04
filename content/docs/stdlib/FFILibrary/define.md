{
  "title": "FFILibrary.define",
  "layout": "brand-docs",
  "order": 302,
  "section": "stdlib",
  "module": "FFILibrary",
  "method": "define",
  "slug": "define"
}
## FFILibrary.define

```try
FFILibrary.define(name: String, returnType: String, argTypes: List<String>) -> Result<FFIFunction>
```

Знаходить символ C-функції у відкритій бібліотеці (`dlsym` / `GetProcAddress`) та повертає багаторазовий обʼєкт `FFIFunction` із заданою сигнатурою.

Підтримувані типи: `"void"` (лише для повернення), `"int32"`, `"int64"`, `"double"`, `"string"` (`const char*`), `"pointer"` (`void*`).

### Параметри

- `name: String` — імʼя експортованої C-функції.
- `returnType: String` — тип значення, що повертається.
- `argTypes: List<String>` — список типів аргументів функції.

### Повертає

`Result<FFIFunction>` — привʼязана функція або `Error`, якщо символ не знайдено чи вказано невідомий тип.

### Приклад

```try
let lib = FFI.open("libm.so.6").value;
let powFn = lib.define("pow", "double", ["double", "double"]).value;
print(powFn.call(2.0, 10.0).value); // 1024
```
