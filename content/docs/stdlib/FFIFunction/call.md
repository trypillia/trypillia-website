{
  "title": "FFIFunction.call",
  "layout": "brand-docs",
  "order": 305,
  "section": "stdlib",
  "module": "FFIFunction",
  "method": "call",
  "slug": "call"
}
## FFIFunction.call

```try
FFIFunction.call(...values: Any) -> Result<Any>
```

Викликає нативну C-функцію, попередньо оголошену через `FFILibrary.define()`, із переданими аргументами.

### Параметри

- `...values: Any` — аргументи, що відповідають списку `argTypes`, заданому під час `define()`.

### Повертає

`Result<Any>` — значення, повернуте C-функцією (або `nil` для `"void"`), чи `Error` у разі невідповідності типів/кількості аргументів.

### Приклад

```try
let lib = FFI.open("libm.so.6").value;
let cosFn = lib.define("cos", "double", ["double"]).value;
print(cosFn.call(0.0).value); // 1
```
