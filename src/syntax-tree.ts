import { XMLDocument, DOMParser, Element } from "./window.ts";

const ConstructableXMLDocument: typeof XMLDocument = new Proxy(XMLDocument, {
  construct(target, argArray, newTarget) {
    return globalThis.Object.setPrototypeOf(
      new DOMParser().parseFromString(`<x/>`, "application/xml"),
      newTarget.prototype,
    );
  },
});

const xmlDocument = new ConstructableXMLDocument();
function constructableElement(localName: string): typeof Element {
  return new Proxy(Element, {
    construct(target, argArray, newTarget) {
      return globalThis.Object.setPrototypeOf(
        xmlDocument.createElementNS("", localName),
        newTarget.prototype,
      );
    },
  });
}

export class Document extends ConstructableXMLDocument {}
export class JSONText extends constructableElement("json-text") {}
export class BeginArray extends constructableElement("begin-array") {}
export class BeginObject extends constructableElement("begin-object") {}
export class EndArray extends constructableElement("end-array") {}
export class EndObject extends constructableElement("end-object") {}
export class NameSeparator extends constructableElement("name-separator") {}
export class ValueSeparator extends constructableElement("value-separator") {}
export class WS extends constructableElement("ws") {}
export class Value extends constructableElement("value") {}
export class False extends constructableElement("false") {}
export class Null extends constructableElement("null") {}
export class True extends constructableElement("true") {}
export class Object extends constructableElement("object") {}
export class Member extends constructableElement("member") {}
export class Array extends constructableElement("array") {}
export class Number extends constructableElement("number") {}
export class DecimalPoint extends constructableElement("decimal-point") {}
export class Digit1_9 extends constructableElement("digit1-9") {}
export class E extends constructableElement("e") {}
export class Exp extends constructableElement("exp") {}
export class Frac extends constructableElement("frac") {}
export class Int extends constructableElement("int") {}
export class Minus extends constructableElement("minus") {}
export class Plus extends constructableElement("plus") {}
export class Zero extends constructableElement("zero") {}
export class String extends constructableElement("string") {}
export class Char extends constructableElement("char") {}
export class Escape extends constructableElement("escape") {}
export class QuotationMark extends constructableElement("quotation-mark") {}
export class Unescaped extends constructableElement("unescaped") {}

if (import.meta.vitest) {
  const { test, expect } = await import("vite-plus/test");

  test("dev", async () => {
    console.log(new Document());
  });
}
