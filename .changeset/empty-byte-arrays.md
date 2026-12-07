---
'@graphprotocol/graph-ts': patch
---

Return zero bytes from `ByteArray.empty()` and `Bytes.empty()`. Use `ByteArray.fromI32(0)` or `Bytes.fromI32(0)` for the previous four zero bytes.
