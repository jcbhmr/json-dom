export default function stringify(
  value: unknown,
  replacer?: ((this: unknown, key: string, value: unknown) => unknown) | (string | number)[] | null,
  space?: string | number,
): string {
  // @ts-ignore For some reason 2x overloads don't collapse to a union type.
  return JSON.stringify(value, replacer, space);
}
