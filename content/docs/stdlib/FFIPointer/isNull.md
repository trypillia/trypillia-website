{
  "title": "FFIPointer.isNull",
  "layout": "brand-docs",
  "order": 306,
  "section": "stdlib",
  "module": "FFIPointer",
  "method": "isNull",
  "slug": "isNull"
}
## FFIPointer.isNull

```try
FFIPointer.isNull() -> Bool
```

Перевіряє, чи вказує `FFIPointer` на нульову адресу (`NULL`).

### Повертає

`Bool` — `true`, якщо вказівник дорівнює `NULL`, інакше `false`.

### Приклад

```try
let ptr = FFI.nullPointer();
print(ptr.isNull()); // true
```
