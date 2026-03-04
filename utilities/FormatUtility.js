// format Utility
/**
 * @author Askia
 */

export default {
    /**
     * 格式化金额到金额字符串。
     * <br>
     * 使用方法：
     * <code><pre>
     *       import FormatUtil from FormatUtil;
     *       FormatUtil.formatMoney(23);  // 返回：$23.00
     *       FormatUtil.formatMoney(23, 'CNY');  // 返回：￥23.00</pre>
     * </code>
     * <p><b>注意：此方法会自动进行四舍五入</b></p>
     * @param num 金额
     * @param currency 货币名
     * @returns {string} 带货币名的金额字符串
     */
    formatMoney: function (num, currency = 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(num);
    },


    formatDateTime: function (d, fmt = 'yyyy-MM-dd hh:mm:ss') {
        const pad = n => n.toString().padStart(2, '0');
        const obj = {
            yyyy: d.getFullYear(),
            MM: pad(d.getMonth() + 1),
            dd: pad(d.getDate()),
            hh: pad(d.getHours()),
            mm: pad(d.getMinutes()),
            ss: pad(d.getSeconds())
        };
        return fmt.replace(/yyyy|MM|dd|hh|mm|ss/g, k => obj[k]);
    }
}


