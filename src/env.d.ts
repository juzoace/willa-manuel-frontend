/// <reference types="vite/client" />

interface ImportMetaEnv {

 
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

export interface IAll {
  help: ImportMeta;
}
