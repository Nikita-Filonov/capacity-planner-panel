export type ValidationItem = {
  loc: (string | number)[];
  msg: string;
  type?: string;
};

export class HTTPError extends Error {
  status?: number;
  payload?: unknown;

  constructor(message: string, opts?: { status?: number; payload?: unknown }) {
    super(message);
    this.name = 'HTTPError';
    this.status = opts?.status;
    this.payload = opts?.payload;
  }

  get isValidationError(): boolean {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: any = this.payload;
    return Array.isArray(payload?.detail) && this.status === 422;
  }

  get validationErrors(): ValidationItem[] {
    if (!this.isValidationError) {
      return [];
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: any = this.payload;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (payload?.detail as any[]).map((item) => ({
      loc: item.loc ?? [],
      msg: item.msg ?? String(item),
      type: item.type,
    }));
  }

  get isSystemError(): boolean {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: any = this.payload;
    return (
      !Array.isArray(payload?.detail) && typeof payload?.detail === 'string'
    );
  }

  get systemError(): string {
    if (!this.isSystemError) {
      return 'Unknown error';
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (this.payload as any).detail;
  }
}
