export const getCycle = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  return `CYCLE_${year}`;
};
