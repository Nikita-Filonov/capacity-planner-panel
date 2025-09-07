export type ToastVariant = 'error' | 'success' | 'warning' | 'info';

export type ToastOptions = {
  variant?: ToastVariant;
  duration?: number;
};

type Notify = (message: string, options?: ToastOptions) => void;

let impl: Notify = (message) => console.log('[toast]', message);
export const setNotifier = (fn: Notify) => {
  impl = fn;
};
export const notify: Notify = (message, options) => impl(message, options);

export const notifyError = (
  message: string,
  options?: Omit<ToastOptions, 'variant'>,
) => notify(message, { ...options, variant: 'error' });
export const notifySuccess = (
  message: string,
  options?: Omit<ToastOptions, 'variant'>,
) => notify(message, { ...options, variant: 'success' });
export const notifyInfo = (
  message: string,
  options?: Omit<ToastOptions, 'variant'>,
) => notify(message, { ...options, variant: 'info' });
export const notifyWarning = (
  message: string,
  options?: Omit<ToastOptions, 'variant'>,
) => notify(message, { ...options, variant: 'warning' });
