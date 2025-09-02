export const getDeltaColor = (delta: number) => {
  if (delta < 0) {
    return 'info';
  }

  if (delta > 0) {
    return 'error';
  }

  return 'success';
};
