export declare abstract class ValueObject<T> {
    readonly value: T;
    protected constructor(value: T);
    equals(vo: ValueObject<T>): boolean;
}
