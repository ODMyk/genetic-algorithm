function validatePositiveReal(value: string) {
  const number = Number(value);

  if (!Number.isFinite(number) || number <= 0) {
    return "Must be a positive real number";
  }
}

function validatePositiveInteger(value: string) {
  const number = Number(value);

  if (!Number.isInteger(number) || number <= 0) {
    return "Must be a positive integer";
  }
}

function validateInteger(value: string) {
  const number = Number(value);

  if (!Number.isInteger(number)) {
    return "Must be an integer";
  }
}

export const TextValidation = {
  validatePositiveReal,
  validatePositiveInteger,
  validateInteger,
};
