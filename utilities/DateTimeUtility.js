function diff(t1, t2 = new Date()) {
    return Math.abs(t1 - t2);
}


function add(date, type, value) {
    const t = new Date(date);        // 避免副作用
    switch (type) {
        case 'ms':   t.setMilliseconds(t.getMilliseconds() + value); break;
        case 's':    t.setSeconds(t.getSeconds() + value); break;
        case 'm':    t.setMinutes(t.getMinutes() + value); break;
        case 'h':    t.setHours(t.getHours() + value); break;
        case 'd':    t.setDate(t.getDate() + value); break;
        case 'M':    t.setMonth(t.getMonth() + value); break;
        case 'y':    t.setFullYear(t.getFullYear() + value); break;
    }
    return t;
}




export /**
 * 给定一个秒数，将他计算为天：时 ： 分 ： 秒(保留两个小数的格式，如 XX:XX:XX)
 * @param seconds
 * @param locale
 * @returns {string}
 */
function formatSeconds(seconds, locale = 'zh_HK') {
    const intSeconds = Math.floor(seconds);
    let dayLeast = 0;
    if (seconds >= (24 * 60 * 60)){
        dayLeast = Math.floor(intSeconds / (24 * 60 * 60));
        // 剩余的一天时间
        seconds = Math.floor(intSeconds % (24 * 60 * 60));
    }
    // 计算小时数
    const hours = Math.floor(seconds / 3600);
    // 计算剩余的秒数
    const remainingSecondsAfterHours = seconds % 3600;
    // 计算分钟数
    const minutes = Math.floor(remainingSecondsAfterHours / 60);
    // 计算最终的秒数
    const finalSeconds = remainingSecondsAfterHours % 60;

    // 格式化为两位数

    // 返回格式化的字符串(建议放在本地化里面做这个)
    if (locale === 'zh_CN' || locale === 'zh-CN') {
        if (dayLeast !== 0){
            return `${dayLeast}天 ${hours}小时 ${minutes}分钟 ${finalSeconds}秒`;
        }
        else{
            return `${hours}小时 ${minutes}分钟 ${finalSeconds}秒`;
        }
    }
    // en
    else if (locale === 'en' || locale.includes('en')) {
        if (dayLeast !== 0){
            return `${dayLeast}d ${hours}h ${minutes}m ${finalSeconds}s`;
        }
        else{
            return `${hours}h ${minutes}m ${finalSeconds}s`;
        }
    }
    // HK
    else{
        if (dayLeast !== 0){
            return `${dayLeast}天 ${hours}小時 ${minutes}分鐘 ${finalSeconds}秒`;
        }
        else{
            return `${hours}小時 ${minutes}分鐘 ${finalSeconds}秒`;
        }
    }

}



export /**
 * 给定两个时间，如果t1在t2之前则返回true, 否则返回false
 * @param t1 时间1
 * @param t2 时间2, 如果时间2不提供则使用当前时间
 * @returns true = t1 小于 t2, false = t2 大于等于t1
 */
function timeBefore(t1, t2 = new Date()){
    // 转为Date
    t1 = new Date(t1);
    return t2 > t1;
}

export /**
 * 给定两个时间，如果t1在t2之后则返回true, 否则返回false
 * @param t1 时间1
 * @param t2 时间2, 如果时间2不提供则使用当前时间
 * @returns {boolean}
 */
function timeAfter(t1, t2 = new Date()){
    t1 = new Date(t1);
    return t1 > t2;
}

/**
 * 如果 ta 小于 t 小于 tb 则返回true
 * @param ta
 * @param t
 * @param tb
 * @returns {boolean}
 */
export function timeBetween(ta, t, tb){
    return timeBefore(t, tb) && timeAfter(t, ta);
}

/**
 * 将给定的时间(秒数) ==>  HH:mm:ss的格式
 * @param totalSeconds 总秒数
 * @returns {string} 格式化完成的字符串
 */
export function timeFormat(totalSeconds){
    // 计算小时、分钟和秒
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    // 格式化时间为 HH:MM:SS
    const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    return formattedTime;
}

export function dateTimeDiff(t1, t2 = new Date(), unit = UNIT.MILLISECONDS, keepLeast = false){
    // 1. 计算两个时间的差值(毫秒)
    const leastT = t2 - t1;
    if (unit === UNIT.MILLISECONDS){
        return leastT;
    }
    else if (unit === UNIT.SECOND){
        return keepLeast? leastT / 1000 : Math.floor(leastT / 1000);
    }
    else if (unit === UNIT.MINUTE){
        return keepLeast? leastT / 1000 / 60 : Math.floor(leastT / 1000 / 60);
    }
    else if (unit === UNIT.HOUR){
        return keepLeast? leastT / 1000 / 60 / 60 : Math.floor(leastT / 1000 / 60 / 60);
    }
    else if (unit === UNIT.DAY){
        return keepLeast? leastT / 1000 / 60 / 60 / 24 : Math.floor(leastT / 1000 / 60 / 60 / 24);
    }
    else if (unit === UNIT.MONTH){
        return calculateMonthsDifference(t1, t2);
    }
    else if (unit === UNIT.YEAR){
        return calculateYearsDifference(t1, t2);
    }
}
function calculateMonthsDifference(startDate, endDate) {
    const startYear = startDate.getFullYear();
    const startMonth = startDate.getMonth();
    const endYear = endDate.getFullYear();
    const endMonth = endDate.getMonth();

    const yearDifference = endYear - startYear;
    const monthDifference = endMonth - startMonth;

    return yearDifference * 12 + monthDifference;
}
function calculateYearsDifference(startDate, endDate) {
     const startYear = startDate.getFullYear();
     const endYear = endDate.getFullYear();
     return endYear - startYear;
}

const UNIT =  {
    HOUR: Symbol('HOUR'),
    MONTH: Symbol('MONTH'),
    DAY: Symbol('DAY'),
    MINUTE: Symbol('MINUTE'),
    SECOND: Symbol('SECOND'),
    YEAR: Symbol('YEAR'),
    MILLISECONDS: Symbol('MILLISECONDS'),
}

console.log(dateTimeDiff(Date.parse("2025-12-09 15:43:00"), new Date(), UNIT.HOUR));

export default {
    UNIT: UNIT
}

