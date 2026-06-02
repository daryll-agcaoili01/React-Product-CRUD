export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
}
interface TodoType{
    id:number,
    img:string,
    product_name:string,
    desc:string,
    is_new:boolean,
    is_featured:boolean
    // text:string
}
interface TodoProp{
    todo:TodoType[]
}
export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
     todo: TodoType[]
};
