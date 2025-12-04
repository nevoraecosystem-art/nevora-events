export type Result<T> = SuccessResult<T> | FailureResult;

interface SuccessResult<T> {
  success: true;
  data: T;
  message?: string;
}

interface FailureResult {
  success: false;
  error: string;
}

export function ok<T>(data: T, message?: string): Result<T> {
  return { success: true, data, message };
}

export function fail(error: string): Result<never> {
  return { success: false, error };
}
