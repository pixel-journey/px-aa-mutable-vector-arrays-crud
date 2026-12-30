# Erasing index 0 slides every later value down

A vector `[1, 2, 3]` after `eraseAt` of index `0` is `[2, 3]`. The value `3` now sits where `2` sat. Index `2` is no longer a legal erase.

| Value | Fits |
| --- | --- |
| int64 `9223372036854775807` | yes |
| one past that | no |
| uint64 `18446744073709551615` | yes |
| one past that | no |
| a string of `256` characters | yes |

`257` characters were already refused. `256` is the last length this lab keeps.

This file does not call `setassetdata`.
