import { useState } from 'react';
import { HTTPError, ValidationItem } from '@/shared/api/http';

export type ValidationMap = Record<string, string>;

export interface ValidationErrorsStore {
  at(location: string): boolean;

  all(): Readonly<ValidationMap>;

  text(location: string): string | undefined;

  clearAll(): void;

  setFromError(error: unknown): void;

  setFromItems(items: ValidationItem[]): void;
}

export const useValidationErrorsStore = (): ValidationErrorsStore => {
  const [validationMap, setValidationMap] = useState<ValidationMap>({});

  const setFromItems = (items: ValidationItem[]) => {
    const map: ValidationMap = {};
    for (const item of items) {
      map[item.loc.join('.')] = item.msg;
    }

    setValidationMap(map);
  };

  const setFromError = (error: unknown) => {
    if (error instanceof HTTPError && error.isValidationError) {
      setFromItems(error.validationErrors);
    }
  };

  const clearAll = () => setValidationMap({});

  return {
    at: (location: string) => Boolean(validationMap[location]),
    all: () => validationMap,
    text: (location: string) => validationMap[location],
    clearAll,
    setFromError,
    setFromItems,
  };
};
