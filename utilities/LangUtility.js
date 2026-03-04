/**
 * 女生自用 99新 Javascript 语言层级工具类
 * @author Askia
 * @version 1.0-2025.10.28
 * @since 2025.10.28
 */

export class ObjectType{
    /**
     * 判断一个对象是否是空对象, 即{}
     * @param obj object类型
     * @returns {boolean} 如果对象是空对象, 则返回true, 否则返回false
     */
    static isEmptyPlainObject(obj) {
        return Object.prototype.toString.call(obj) === '[object Object]' && Object.keys(obj).length === 0;
    }

    /**
     * 判断一个obj是否是对象类型
     * @param obj object类型
     * @returns {boolean} 如果对象是对象类型, 则返回true, 否则返回false
     */
    static isPlainObject(obj){
        return Object.prototype.toString.call(obj) === '[object Object]' &&
            (obj.constructor === undefined || obj.constructor === Object);
    }

    /**
     * **严格判断一个对象是否是非空对象.**
     *
     * 非空对象严格遵循下面的条件：
     * 1. 首先一定得是对象, 即他的typeof一定是Object, 且原型链中是[object Object],  过滤掉数组等内容
     * 2. obj.constructor === Object 或者 obj.constructor === undefined
     * 3. 拥有至少一个Keys, 排除{}对象
     *
     * @param obj 对象
     * @returns {*|boolean} 如果是则返回True, 否则返回False
     */
    static isNotEmptyPlainObject(obj){
        return this.isPlainObject(obj) && Object.keys(obj).length !== 0;
    }
}

export class StringType{
    /**
     * 判断提供的str是否是非空字符串
     * @param str
     * @returns {boolean}
     */
    static isNotEmptyString(str){
        return typeof str === 'string' && str.length !== 0;
    }

    static isEmptyString(str){
        return typeof str === 'string' && str.length === 0;
    }
    static isString(str){
        return typeof str === 'string';
    }
}

export class FunctionType{
    /**
     * 判断参数是否是函数类型
     * @param fn
     * @returns {boolean}
     */
    static isFunction(fn){
        return typeof fn === 'function';
    }

    /**
     * 判断参数是否是同步函数（Async Function）
     * @param fn
     * @returns {boolean}
     */
    static isAsyncFunction(fn){
        if (this.isFunction(fn)){
            return Object.prototype.toString.call(fn) === '[object AsyncFunction]';
        }
        return false;
    }
}


/**
 * **根据当前字符串生成特定的省略字符串**<br>
 * 此方法用于将部分过长的字符串省略成短字符，以便记忆, 比如将a00a76e53fd241ceb8aed1d27866740e省略成a00a76, 可以加入自己的符号, 比如：a00a76..
 * @param str 待处理的字符
 * @param limit 限制的位数
 * @param ellipsis 限制符
 * @since 2026.1.12
 */
export function makeEllipsisString(str, limit = 10, ellipsis = "..."){
    const limitStr = str.slice(0, limit);
    if (ellipsis){
        return limitStr + ellipsis;
    }
    else{
        return limitStr;
    }
}

