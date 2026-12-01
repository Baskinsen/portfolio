export type CommandResult =
  | { readonly kind: 'navigate'; readonly href: string }
  | { readonly kind: 'print'; readonly text: string }
  | { readonly kind: 'clear' };
