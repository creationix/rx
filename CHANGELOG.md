# Changelog

## 0.11.1

- `findByPrefix` finds keys in objects that share their schema with another, in RX and RXB. It found nothing in them, without an error (#5). Thanks to @Rohit-girish-Belagali for the fix (#8).
- The docs give the right cost for looking up a key in an object with a shared schema, and the right base64 example (#6).

## 0.11.0

- Numbers come back exactly, in RX and RXB. Fractions were rounded to 14 digits. Those that rounded to a whole number, such as 0.9999999999999999 and most above 1e13, could change sign or give a document that can't be read (#4). Negative whole numbers below -2^52 could also change sign.
- Update readers before writers. Older readers can lose the last digit of a number with 16 or 17 digits, or the sign of a negative one.
- `splitNumber` returns a bigint base when it's past the safe integers.

## 0.10.1

- Published to npm from GitHub Actions by trusted publishing, with provenance. The library and the CLI are unchanged from 0.10.0.
