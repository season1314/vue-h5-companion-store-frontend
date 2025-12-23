import request from "@/utils/request";

/**
 * 首页
 * @returns {*}
 */
export function getHomeData() {
    return request.get("index", {}, { login: false });
}

/**
 * 首页
 * @returns {*}
 */
export function getCanvas() {
    return request.post("api/getNavList", {}, { login: false });
}



/**
 * 上传定位
 * @returns {*}
 */
export function getupdateWorkerLng(data) {
    return request.post("api/updateWorkerLng", data, {
        login: true
    });
}


/**
 * 订单支付
 * @returns {*}
 */
export function getPayOrder(data) {
    return request.post("api/PayOrder", data);
}

/**
 * 获取微信sdk配置
 * @returns {*}
 */
export function getWechatConfig() {
    return request.get(
        "wechat/getWxSign?url =" + encodeURIComponent(location.href)
    )
}

/**
 * 获取微信sdk配置
 * @returns {*}
 */
export function wechatAuth(code) {
    return request.get(
        "wechat/oauth?code=" + code, { login: false }
    );
}
export function getWxSign() {
    return new Promise((resolve, reject) => {
        request.get("wechat/getWxSign?url=" + encodeURIComponent(location.href)).then(res => {
            console.log(res);

            resolve(res);
        }).catch(err => {
            resolve(err)
        })
    });
}

export function getWxAuthorize(code) {
    return new Promise((resolve, reject) => {
        request.get("wechat/oauth?code=" + code).then(res => {
            console.log(res);

            resolve(res);
        }).catch(err => {
            resolve(err)
        })
    });
}
