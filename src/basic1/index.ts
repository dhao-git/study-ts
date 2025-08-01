let a: number = 1;

// // 数组
// let initArr: number[] = [1,3]
// let strArr: Array<string> = ['1']

// // Array<string> === string[]

// // 对象
// const obj: { myName: string; myAge: number } = {
//     myName: 'dd',
//     myAge: 12
// }

// // 外部定义类型
// type TypeObj = {
//     myName: string;
//     myAge: number;
//     married?: boolean // ? 表可选属性定义
// }

// // 若不给obj定义类型，他也不是any，会根据对象值进行类型推断 
// const obj2: TypeObj = {
//     myName: 'dd',
//     myAge: 14
// }

// // 限制 属性可选类型
// const infoArr: (string | number | boolean)[] = ['dd', 13, true]
// // 对['dd', 13, true] 结构 和 数据类型 一起约束
// type TypeArr = [string, number, boolean?]
// const infoArr2: TypeArr = ['dd', 13, true]

// // 返回值类型 void：表无返回值  
// // ?. 语法 不存在直接返回undefined
// function plus (a: number, b?: string): void {
//     // return a + (b ? 1 : 2);
//     console.log(b?.toString());
// }

// const res = plus(1, '3')

// void 0 => undefined

// 联合类型
// 类型别名 type TypeObj = {}


/**
 * 接口类型
 * 接口：接入的规范
 */

/**
 * 基本类型、数组、元祖、联合类型、函数等 =》 类型别名
 * 对象、类接口 =》 接口
 */
// // 类型别名
// type TypePlusArgs = {
//     a: number;
//     b: number;
// }

// // 接口定义
// interface IPlusArgs {
//     a: number;
//     b: number;
// }

// function plus ({ a, b }: IPlusArgs): number {
//     return a + b;
// }

// plus({
//     a: 1,
//     b: 2
// })

// ----------\
/**
 * 任意key设置
 * 所有的key都是number类型
 */

type TypeObj = {
    [key: string] : number
}

const obj: TypeObj = {
    a: 1,
    b: 2
}

// 定义函数
type TypePlus = (a: number, b: number) => number;
interface IPlus {
    (a: number, b: number): number
}

const plus: TypePlus = (a: number, b: number): number => {
    return a + b
}
const plus2: IPlus = (a: number, b: number): number => {
    return a + b
}

// 交叉类型
// type
type TypeUser = {
    id: number;
    name: string
}

type TypeAdmin = TypeUser & {
    loginKey: string
}

// interface
interface IUser {
    id: number;
    name: string;
}

interface IAdmin extends IUser {
    oginKey: string
}

// --------
// 接口合并
// 再次定义的IUser，会跟之前的合并
interface IUser { 
    isAdmin?: boolean
}