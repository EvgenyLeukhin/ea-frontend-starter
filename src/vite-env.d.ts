/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

interface ImportMetaEnv {
  readonly BACKEND_HOST?: string;
  readonly REACT_APP_API_HOST?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
