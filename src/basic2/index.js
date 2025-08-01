"use strict";
/**
 * 类型断言 as
 * 从程序员立场出发，告诉TS类型结果
 *
 * 非空断言 !
 * 程序员告诉TS 表达式的结果一定不为空（联合类型）
 *
 * 断言在js中的表现？
 * TS在编译时，会将所有的断言去掉
 */
const oBox = document.getElementById('box');
// 非空断言 叹号!
oBox.innerHTML = 'I love you';
/**
 * ?. 有可能为空的时候，调用方法或属性时使用
 * !. 当你确定返回的值一定不是空的时候
 */
// 类型断言 告诉TS将HTMLElement类型转为<HTMLCanvasElement>
const oCan = document.getElementById('myCan');
// const oCan = <HTMLCanvasElement>document.getElementById('myCan');
const ctx = oCan.getContext('2d');
const obj2 = {
    a: 1,
    b: 2
};
for (let key in obj2) {
    console.log(obj2[key]);
    console.log(obj2[key]);
}
