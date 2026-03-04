// 防抖函数
import { FunctionType } from "LangUtility.js";

/**
 * 防抖函数。
 * <b>该函数可以将一个正常的函数变量防抖函数,仅需要提供你想要转为防抖版本的函数和防抖延迟即可</b>
 * <pre>
 *     function a(){}
 *     let debounceA = debounce(a, 700);
 *     debounceA();     // 函数将会在700毫秒之后执行, 在700毫秒内调用将重置700毫秒计时直到没有再次触发时才会调用
 * </pre>
 * @param fn
 * @param delay
 * @returns {(function(...[*]): void)|*}
 */
export const debounce = (fn, delay = 300) => {
    let timer = null;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn(...args);
        }, delay);
    }
}

/**
 * 执行异步函数版本
 * @param asyncFn async Function
 * @param delay 延迟
 * @returns {(function(...[*]): void)|*}
 */
export const debounceAsync = (asyncFn, delay = 300) => {
    if (FunctionType.isAsyncFunction(asyncFn)) {
        let timer = null;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(async () => {
                await asyncFn(...args);
            }, delay);
        }
    }
    throw new TypeError("asyncFn must be an async function");
}

export const debounceRetAsync = (asyncFn, delay = 300,
                                 resolve = (result) => {}, reject = (reason) => {},
                                 fullReject = (reason) => {}, finallySolve = () => {}) => {

    if (FunctionType.isAsyncFunction(asyncFn)) {
        let timer = null;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(async () => {
                await asyncFn(...args).then(resolve, reject).catch(fullReject).finally(finallySolve);
            }, delay);
        }
    }
    throw new TypeError("asyncFn must be an async function");
}


/**
 * 防抖函数。
 * <b>该函数可以将一个正常的函数变量防抖函数,仅需要提供你想要转为防抖版本的函数和防抖延迟即可</b>
 * <pre>
 *     function a(){}
 *     let debounceA = debounce(a, 700);
 *     debounceA();     // 函数将会在700毫秒之后执行, 在700毫秒内调用将重置700毫秒计时直到没有再次触发时才会调用
 * </pre>
 * @param fn
 * @param delay
 * @returns {(function(...[*]): void)|*}
 */
export function debounce2(fn, delay = 300) {
    let timer = null;
    return function debounced(...args) {   // 具名函数，不是箭头
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(this, args);  // 保留调用者上下文
        }, delay);
    };
}

// 立即执行版本
export const debounce3 = (fn, delay, immediate = false) => {
    let timer = null;
    return function (...args) {
        if (immediate && !timer) fn.apply(this, args);
        clearTimeout(timer);
        timer = setTimeout(() => {
            if (!immediate) fn.apply(this, args);
            timer = null;
        }, delay);
    };
};

// 带返回值版本的防抖
/**
 * 带返回值的防抖函数
 * @param {Function} fn  原函数
 * @param {number}   ms  延迟毫秒
 * @returns {Function}   返回一个新的防抖函数，调用后返回 Promise
 */
export function debounce4(fn, ms = 300) {
    let timer = null;
    return function (...args) {
        return new Promise((resolve, reject) => {
            if (timer) clearTimeout(timer);
            timer = setTimeout(() => {
                try {
                    const result = fn.apply(this, args);
                    // 支持同步或 Promise 返回值
                    resolve(result);
                } catch (err) {
                    reject(err);
                }
                timer = null;
            }, ms);
        });
    };
}

