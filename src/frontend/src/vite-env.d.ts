interface ImportMetaEnv {
  /** Optional absolute URL of the API, e.g. https://api.example.com/api */
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
