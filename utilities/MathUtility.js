/**
 * 女生自用 99新 JavaScript数学工具类
 * @author Askia
 * @version 2026-1-13
 */

/**
 * 保留radius位小数
 * @param num
 * @param radius
 * @returns {number}
 */
export function ceilTo(num, radius = 2) {
    return Number((Math.ceil(num * 100) / 100).toFixed(radius));
}

export function ceilAbsTo(num, radius = 2){
    let nev = false;
    if (num < 0){
        nev = true;
    }
    if (nev){
        num = -num;
        return -Number((Math.ceil(num * 100) / 100).toFixed(radius));
    }
    else{
        return Number((Math.ceil(num * 100) / 100).toFixed(radius));
    }
}


/**
 * 向下取证保留两位小数, 比如 2.3 ==> 2 5.7 ==> 5 -1.5 ==> -2
 * @param num
 * @param radius
 * @returns {number}
 */
export function floorTo(num, radius = 2) {
    return Number((Math.floor(num * 100) / 100).toFixed(radius));
}

/**
 * 绝对值保证向下取证, 区别在于负数，比如 2.3 ==> 2  5.7 ==> 5 -1.5 ==> -1
 * @param num 任何小数
 * @param radius
 * @returns {number}
 */
export function floorAbsTo(num, radius = 2) {
    let nev = false;
    if (num < 0){
        nev = true;
    }
    if (nev){
        num = -num;
        return -Number((Math.floor(num * 100) / 100).toFixed(radius));
    }
    else{
        return Number((Math.floor(num * 100) / 100).toFixed(radius));
    }
}

/**
 * 带保留位的四舍五入函数, 此方法解决保留n位小数问题.
 *
 * 比如：1.23465保留2位小数即为1.23, 1.3567保留两位小数就是1.36
 *
 * @param number 任何小数
 * @param precision 要保留的位数
 * @returns {number} 一个数字，代表保留n位之后的结果
 */
export function round(number, precision = 2) {
    return Math.round(Number.parseFloat(number + "e" + precision)) / Math.pow(10, precision);
}

/**
 * 统计一个数组有多少位
 * @param num
 * @returns {number}
 */
export function countDigits(num) {
    // 去除负号和小数点，仅保留数字部分
    const str = Math.abs(num).toString().replace('.', '');
    return str.length;
}

/**
 * 统计一个数字有多少小数
 * @param num
 * @returns {number|string}
 */
export function countFloats(num){
    const floatString = Math.abs(num).toString();
    const floatIndex = floatString.indexOf('.');
    if (floatIndex === -1) {
        return 0;
    }
    else{
        return floatString.substring(floatIndex + 1, floatString.length);
    }
}
