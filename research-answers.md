# Research questions

| Method | Explanation and example |
| --- | --- |
| `Array.join()` | Returns one string containing the array elements. The argument chooses what goes between them. `["0", "1", "1", "0"].join()` gives `"0,1,1,0"`. With `join("-")`, it gives `"0-1-1-0"`. [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join) |
| `String.charAt(index)` | Returns a one-unit string at the given zero-based UTF-16 index, or an empty string if that index is out of range. `"0110".charAt(1)` gives `"1"` and `"0110".charAt(4)` gives `""`. [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charAt) |
| `String.slice(start, end)` | Returns the part of a string starting at `start` and stopping just before `end`. `"abcdef".slice(1, 4)` gives `"bcd"`. With `const bits = "0100000101000010"`, `bits.slice(0, 8)` gives `"01000001"` and `bits.slice(8, 16)` gives `"01000010"`. [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice) |
| `Number.parseInt(group, 2)` | Interprets the digits as base 2 and returns the corresponding number. `Number.parseInt("01000001", 2)` gives `65`. [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseInt) |
