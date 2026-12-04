{
  "title": "FFILibrary.call",
  "layout": "brand-docs",
  "order": 303,
  "section": "stdlib",
  "module": "FFILibrary",
  "method": "call",
  "slug": "call"
}
## FFILibrary.call

```try
FFILibrary.call(name: String, returnType: String, argTypes: List<String>, ...values: Any) -> Result<Any>
```

Одноразово знаходить і викликає нативну C-функцію без попереднього створення `FFIFunction` через `define()`.

### Параметри

- `name: String` — імʼя C-функції.
- `returnType: String` — тип значення, що повертається (`"void"`, `"int32"`, `"int64"`, `"double"`, `"string"`, `"pointer"`).
- `argTypes: List<String>` — список типів аргументів.
- `...values: Any` — значення аргументів у відповідному порядку.

### Повертає

`Result<Any>` — результат виконання нативної функції або `Error`.

### Приклад

```try
let lib = FFI.open("libm.so.6").value;
let res = lib.call("sqrt", "double", ["double"], 16.0);
print(res.value); // 4
```
