import { Token } from "./token";
export type Factory<T> = () => T;
export declare class Container {
    private registry;
    register<T>(token: Token<T>, factory: Factory<T>): void;
    resolve<T>(token: Token<T>): T;
    reset(): void;
}
export declare const container: Container;
