{
  "title": "FFI.open",
  "layout": "brand-docs",
  "order": 300,
  "section": "stdlib",
  "module": "FFI",
  "method": "open",
  "slug": "open"
}
## FFI.open

```try
FFI.open(path: String) -> Result<FFILibrary>
```

Відкриває нативну динамічну бібліотеку (`.so` на Linux, `.dylib` на macOS, `.dll` на Windows) за допомогою `dlopen` / `LoadLibraryA`.

### Параметри

- `path: String` — шлях до файлу бібліотеки або її системна назва (наприклад, `"libm.so.6"`).

### Повертає

`Result<FFILibrary>` — успішний результат із дескриптором `FFILibrary` або `Error`, якщо бібліотеку не вдалося завантажити.

### Приклад

```try
let res = FFI.open("libm.so.6");
if (res.isOk) {
    let lib = res.value;
    let sqrtFn = lib.define("sqrt", "double", ["double"]).value;
    print(sqrtFn.call(9.0).value); // 3
    lib.close();
}
```
