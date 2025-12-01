export interface IService<T, ID = string | number> {
    getAll(): Promise<T[]>;
    getById(id: ID): Promise<T>;
    create(data: Partial<T>): Promise<T>;
    update(id: ID, data: Partial<T>): Promise<T>;
    delete(id: ID): Promise<void>;
}
