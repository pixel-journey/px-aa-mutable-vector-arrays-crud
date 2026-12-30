# Vector mutable CRUD (sibling-safe)

Educational push/erase/clear for AA vector attributes without wiping siblings. Layer 4 of the mutable stack.

Erasing index `0` from `[1, 2, 3]` leaves `[2, 3]`. Index `2` is then illegal. The last int64, `9223372036854775807`, fits. The next integer does not. [INDEX-ZERO.md](INDEX-ZERO.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Ops + indices |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Tables |
| [TIPS.md](TIPS.md) | Design tips |
| [SECURITY.md](SECURITY.md) | Gaps |
| [SOURCES.md](SOURCES.md) | Links |

```bash
npm test
```

MIT — Pixel Journey
