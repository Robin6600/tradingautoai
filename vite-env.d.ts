// Fix for: Error in file vite-env.d.ts on line 1: Cannot find type definition file for 'vite/client'.
// Fix for: Error in file vite-env.d.ts on line 3: Cannot redeclare block-scoped variable 'process'.

declare namespace NodeJS {
  interface ProcessEnv {
    readonly API_KEY: string;
    [key: string]: string | undefined;
  }
}
