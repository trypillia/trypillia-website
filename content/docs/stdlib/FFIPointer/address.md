{
  "title": "FFIPointer.address",
  "layout": "brand-docs",
  "order": 307,
  "section": "stdlib",
  "module": "FFIPointer",
  "method": "address",
  "slug": "address"
}
## FFIPointer.address

```try
FFIPointer.address() -> Number
```

Повертає числове значення адреси вказівника в памʼяті (`uintptr_t`, приведене до числа). Для нульового вказівника повертає `0`.

### Повертає

`Number` — адреса в памʼяті.

### Приклад

```try
let ptr = FFI.nullPointer();
print(ptr.address()); // 0
```
