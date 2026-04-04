import { Window } from "happy-dom";
import * as dom from "happy-dom";

export const window: Window = new Window();

export const document: dom.Document = window.document;

export const Document: typeof window.Document = window.Document;
export type Document = dom.Document;

export const XMLDocument: typeof window.XMLDocument = window.XMLDocument;
export type XMLDocument = dom.XMLDocument;

export const DOMParser: typeof window.DOMParser = window.DOMParser;
export type DOMParser = dom.DOMParser;

export const Element: typeof window.Element = window.Element;
export type Element = dom.Element;

export const HTMLElement: typeof window.HTMLElement = window.HTMLElement;
export type HTMLElement = dom.HTMLElement;

export const Text: typeof window.Text = window.Text;
export type Text = dom.Text;

export const Comment: typeof window.Comment = window.Comment;
export type Comment = dom.Comment;

export const Node: typeof window.Node = window.Node;
export type Node = dom.Node;

export const ProcessingInstruction: typeof window.ProcessingInstruction =
  window.ProcessingInstruction;
export type ProcessingInstruction = dom.ProcessingInstruction;

export const DocumentFragment: typeof window.DocumentFragment = window.DocumentFragment;
export type DocumentFragment = dom.DocumentFragment;

export const Range: typeof window.Range = window.Range;
export type Range = dom.Range;

export const XMLSerializer: typeof window.XMLSerializer = window.XMLSerializer;
export type XMLSerializer = dom.XMLSerializer;

export const NodeIterator: typeof window.NodeIterator = window.NodeIterator;
export type NodeIterator = dom.NodeIterator;

export const TreeWalker: typeof window.TreeWalker = window.TreeWalker;
export type TreeWalker = dom.TreeWalker;

export const NodeFilter: typeof window.NodeFilter = window.NodeFilter;
export type NodeFilter =
  | ((this: unknown, node: Node) => number)
  | { acceptNode(node: Node): number };
