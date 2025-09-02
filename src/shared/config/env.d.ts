interface ImportMetaEnv {
  readonly VITE_SERVER_URL: string;
  readonly VITE_API_VERSION: string;
  readonly VITE_API_DATE_FORMAT: string;
  readonly VITE_API_TIME_FORMAT: string;
  readonly VITE_DURATION_FORMAT: string;
  readonly VITE_PICKER_DATE_FORMAT: string;
  readonly VITE_PICKER_TIME_FORMAT: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
