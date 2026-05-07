/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare module '*.astro' {
  import type { AstroComponent } from 'astro';
  export default AstroComponent;
}

declare module '@components/*' {
  import type { AstroComponent } from 'astro';
  export default AstroComponent;
}

declare module '@layouts/*' {
  import type { AstroComponent } from 'astro';
  export default AstroComponent;
}
