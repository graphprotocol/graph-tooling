---
'@graphprotocol/graph-ts': patch
---

Reject negative values in `BigInt.toU32()` and `BigInt.toU64()` regardless of how many bytes encode the value. Raw `ByteArray` conversions are unchanged.
