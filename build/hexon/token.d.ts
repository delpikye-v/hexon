export type Token<T> = symbol & {
    __type?: T;
};
export declare function createToken<T>(description: string): Token<T>;
