import {
  many,
  many1,
  alt,
  between,
  optional,
  sepBy,
  seq,
  lazy,
  repeat,
  type Parser,
  ParseError,
} from "@fcrozatier/monarch";
import { literal, regex } from "@fcrozatier/monarch/common";
import {
  JSONText,
  Array,
  BeginArray,
  BeginObject,
  Char,
  DecimalPoint,
  Digit1_9,
  Document,
  E,
  EndArray,
  EndObject,
  Escape,
  Exp,
  False,
  Frac,
  Int,
  Member,
  Minus,
  NameSeparator,
  Null,
  Number,
  Object,
  Plus,
  QuotationMark,
  String,
  True,
  Unescaped,
  Value,
  ValueSeparator,
  WS,
  Zero,
} from "./syntax-tree.ts";
import { XMLSerializer } from "./window.ts";

const digit = regex(/^[0-9]/).map((regex) => regex);
const $4hexdig = regex(/^[0-9A-Fa-f]{4}/).map((regex) => regex);

const jsonText = lazy(() => seq(ws, value, ws)).map(([ws1, value, ws2]) => {
  const node = new JSONText();
  node.append(ws1, value, ws2);
  return node;
});
const beginArray = lazy(() => seq(ws, literal("["), ws)).map(([ws1, literal, ws2]) => {
  const node = new BeginArray();
  node.append(ws1, literal, ws2);
  return node;
});
const beginObject = lazy(() => seq(ws, literal("{"), ws)).map(([ws1, literal, ws2]) => {
  const node = new BeginObject();
  node.append(ws1, literal, ws2);
  return node;
});
const endArray = lazy(() => seq(ws, literal("]"), ws)).map(([ws1, literal, ws2]) => {
  const node = new EndArray();
  node.append(ws1, literal, ws2);
  return node;
});
const endObject = lazy(() => seq(ws, literal("}"), ws)).map(([ws1, literal, ws2]) => {
  const node = new EndObject();
  node.append(ws1, literal, ws2);
  return node;
});
const nameSeparator = lazy(() => seq(ws, literal(":"), ws)).map(([ws1, literal, ws2]) => {
  const node = new NameSeparator();
  node.append(ws1, literal, ws2);
  return node;
});
const valueSeparator = lazy(() => seq(ws, literal(","), ws)).map(([ws1, literal, ws2]) => {
  const node = new ValueSeparator();
  node.append(ws1, literal, ws2);
  return node;
});

const ws = many(alt(literal(" "), literal("\t"), literal("\n"), literal("\r"))).map((literals) => {
  const node = new WS();
  node.append(literals.join(""));
  return node;
});

const value: Parser<Value> = lazy(() =>
  alt(false_, null_, true_, object, array, number, string),
).map((alt) => {
  const node = new Value();
  node.append(alt);
  return node;
});
const false_ = literal("false").map((literal) => {
  const node = new False();
  node.append(literal);
  return node;
});
const null_ = literal("null").map((literal) => {
  const node = new Null();
  node.append(literal);
  return node;
});
const true_ = literal("true").map((literal) => {
  const node = new True();
  node.append(literal);
  return node;
});

const object = lazy(() =>
  seq(beginObject, optional(seq(member, many(seq(valueSeparator, member)))), endObject),
).map(([beginObject, members, endObject]) => {
  const node = new Object();
  node.append(beginObject);
  if (members != null) {
    const [member, members2] = members;
    node.append(member);
    for (const [valueSeparator, member] of members2) {
      node.append(valueSeparator, member);
    }
  }
  node.append(endObject);
  return node;
});
const member = lazy(() => seq(string, nameSeparator, value)).map(
  ([string, nameSeparator, value]) => {
    const node = new Member();
    node.append(string, nameSeparator, value);
    return node;
  },
);

const array = lazy(() =>
  seq(beginArray, optional(seq(value, many(seq(valueSeparator, value)))), endArray),
).map(([beginArray, values, endArray]) => {
  const node = new Array();
  node.append(beginArray);
  if (values != null) {
    const [value, values2] = values;
    node.append(value);
    for (const [valueSeparator, value] of values2) {
      node.append(valueSeparator, value);
    }
  }
  node.append(endArray);
  return node;
});

const number = lazy(() => seq(optional(minus), int, optional(frac), optional(exp))).map(
  ([minus, int, frac, exp]) => {
    const node = new Number();
    if (minus != null) {
      node.append(minus);
    }
    node.append(int);
    if (frac != null) {
      node.append(frac);
    }
    if (exp != null) {
      node.append(exp);
    }
    return node;
  },
);
const decimalPoint = literal(".").map((literal) => {
  const node = new DecimalPoint();
  node.append(literal);
  return node;
});
const digit1_9 = regex(/^[1-9]/).map((literal) => {
  const node = new Digit1_9();
  node.append(literal);
  return node;
});
const e = alt(literal("e"), literal("E")).map((literal) => {
  const node = new E();
  node.append(literal);
  return node;
});
const exp = lazy(() => seq(e, optional(alt(minus, plus)), many1(digit))).map(
  ([e, sign, digits]) => {
    const node = new Exp();
    node.append(e);
    if (sign != null) {
      node.append(sign);
    }
    node.append(digits.join(""));
    return node;
  },
);
const frac = lazy(() => seq(decimalPoint, many1(digit))).map(([decimalPoint, digits]) => {
  const node = new Frac();
  node.append(decimalPoint, digits.join(""));
  return node;
});
const int = lazy(() => alt<Zero | [Digit1_9, string[]]>(zero, seq(digit1_9, many(digit)))).map(
  (alt) => {
    const node = new Int();
    if (globalThis.Array.isArray(alt)) {
      const [digit1_9, digits] = alt;
      node.append(digit1_9, ...digits);
    } else {
      node.append(alt);
    }
    return node;
  },
);
const minus = literal("-").map((literal) => {
  const node = new Minus();
  node.append(literal);
  return node;
});
const plus = literal("+").map((literal) => {
  const node = new Plus();
  node.append(literal);
  return node;
});
const zero = literal("0").map((literal) => {
  const node = new Zero();
  node.append(literal);
  return node;
});

const string = lazy(() => seq(quotationMark, many(char), quotationMark)).map(
  ([quotationMark1, chars, quotationMark2]) => {
    const node = new String();
    node.append(quotationMark1, ...chars, quotationMark2);
    return node;
  },
);
const char = lazy(() =>
  alt<Unescaped | [Escape, string | [string, string]]>(
    unescaped,
    seq(
      escape,
      alt<string | [string, string]>(
        literal('"'),
        literal("\\"),
        literal("/"),
        literal("b"),
        literal("f"),
        literal("n"),
        literal("r"),
        literal("t"),
        seq(literal("u"), $4hexdig),
      ),
    ),
  ),
).map((alt) => {
  const node = new Char();
  if (globalThis.Array.isArray(alt)) {
    const [escape, alt2] = alt;
    node.append(escape);
    if (globalThis.Array.isArray(alt2)) {
      const [literal, $4hexdig] = alt2;
      node.append(literal, ...$4hexdig);
    } else {
      node.append(alt2);
    }
  } else {
    node.append(alt);
  }
  return node;
});
const escape = literal("\\").map((literal) => {
  const node = new Escape();
  node.append(literal);
  return node;
});
const quotationMark = literal('"').map((literal) => {
  const node = new QuotationMark();
  node.append(literal);
  return node;
});
const unescaped = alt(
  regex(/^[\x20-\x21]/),
  regex(/^[\x23-\x5B]/),
  regex(/^[\x5D-\u{10FFFF}]/u),
).map((literal) => {
  const node = new Unescaped();
  node.append(literal);
  return node;
});

export default function parse(
  input: string,
  reviver?: (this: unknown, key: string, value: unknown) => unknown,
): Document {
  const node = jsonText.parseOrThrow(input);
  const document = new Document();
  document.documentElement.replaceWith(node);
  return document;
}

if (import.meta.vitest) {
  const { test, expect } = await import("vite-plus/test");

  test("dev", async () => {
    console.log(new XMLSerializer().serializeToString(parse(`true`)));
    console.log(new XMLSerializer().serializeToString(parse(`1`)));
    console.log(new XMLSerializer().serializeToString(parse(`"foo"`)));
    console.log(new XMLSerializer().serializeToString(parse(`{}`)));
    console.log(new XMLSerializer().serializeToString(parse(`[]`)));
  });
}
