export type Result<T> = {
    ok: true;
    data: T;
} | {
    ok: false;
    error: Error;
};
export declare const ok: <T>(data: T) => Result<T>;
export declare const fail: (error: Error) => Result<never>;
