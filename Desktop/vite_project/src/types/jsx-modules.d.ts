declare module "*.jsx" {
  const Component: any;
  export default Component;
  export const ReactComponent: any;
}

declare module "*.css" {
  const content: string;
  export default content;
}

