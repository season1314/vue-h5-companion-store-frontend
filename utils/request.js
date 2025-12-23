// #ifdef H5
// h5端
import Fly from 'flyio/dist/npm/fly'
// #endif

// #ifdef APP-PLUS
// app端
import Fly from 'flyio/dist/npm/wx'
// #endif

// #ifdef MP-WEIXIN
import Fly from 'flyio/dist/npm/wx'
// #endif

import store from '../store'
import { handleLoginFailure } from '@/utils'
import { VUE_APP_API_URL } from '@/config'
import cookie from '@/utils/store/cookie'
import { Encryptwx, Decryptwx } from "../api/au"

const fly = new Fly()
fly.config.baseURL = VUE_APP_API_URL

// 小程序测试请求域名
// #ifdef MP-WEIXIN
// fly.config.baseURL = 'http://29e25012l6.qicp.vip/api'
// #endif

// #ifdef APP-PLUS
// app端
// fly.config.baseURL = 'http://29e25012l6.qicp.vip/api'
// #endif

fly.interceptors.response.use(
    response => {
        if (response.data.code == -4001) {
			// uni.clearStorageSync('storage_key')
            uni.redirectTo({
                url: "/pages/user/Login/index",
                success(res) {
                    console.log(res, '33')
                },
                fail(res) {
                    console.log(res, '355553')
                }
            })
        }
        let getToken = uni.getStorageSync('storage_key');
        if (!getToken) {
            uni.setStorageSync('storage_key', response.headers.authorization);
        } else {
            response.headers.authorization = getToken
        }

        // const token = cookie.get('login_status')


        // 定时刷新access-token
        return response
    },
    error => {
        console.log(error, "结果")
        if (error.toString() == 'Error: Network Error') {
            console.log('————————')
            console.log('请求失败', error)
            console.log('————————')
            handleLoginFailure()
            return Promise.reject({ msg: '未登录', toLogin: true })
        }
        if (error.status == 401) {
            console.log('————————')
            console.log('登录失效 401', error)
            console.log('————————')
            handleLoginFailure()
            return Promise.reject({ msg: '未登录', toLogin: true })
        }
        // if (error.response.data.status == 5109) {
        //     uni.showToast({
        //         title: error.response.data.msg,
        //         icon: 'none',
        //         duration: 2000,
        //     })
        // }
        return Promise.reject(error)
    }
)

const defaultOpt = { login: true }

function baseRequest(options) {

    // 从缓存中获取 token 防止 token 失效后还会继续请求的情况
    let getToken = uni.getStorageSync('storage_key');
    // this.$store.commit(
    //     "login",
    //     getToken
    // );
    // 合并传参过来的 headers
    // 如果接口需要登录，携带 token 去请求
    let apiversion = "v1";
    let route = options.url
    let echostr = Math.random()
    let timestamp = Date.parse(new Date());
    //接口地址 api开头不要域名
    let signature = Encryptwx("HNBGHYUIUYAAAAxZEI6MqJn9YvFx" + echostr + timestamp + route + "h5");
    let Accept = 'application/vnd.PeripheralMall.' + apiversion + '+json';
    options.headers = {
            ...options.headers,
            'api-access-key': "UYJHYUIOIUSFFhyyflrcg5OP8S1CBZ",
            'api-echostr': echostr, //随机字符串
            'api-signature': signature,
            'api-timestamp': timestamp, //时间戳
            'Accept': Accept,
            'api-devicePlam': "h5",
            'api-version': ' 1.0 .0',
                // hahah: 'Bearer2 ',
        }
        // if(options.method=='post'){
        //   options.headers.hahah='Bearer2 '
        // }

    if (options.login === true) {
        options.headers = {
            ...options.headers,
            Authorization: getToken,
        }
    }

    // // 如果需要登录才可访问的接口没有拿到 token 视为登录失效
    // if (options.login === true && !token) {
    //   // 跳转到登录或授权页面
    //   handleLoginFailure()
    //   // 提示错误信息
    //   return Promise.reject({ msg: '未登录', toLogin: true })
    // }
    // 结构请求需要的参数
    const { url, params, data, login, ...option } = options

    // 发起请求
    return fly
        .request(url, params || data, {
            ...option,
        })
        .then(res => {
            const data = res.data || {}
            if (res.status !== 200) {
                return Promise.reject({ msg: '请求失败', res, data })
            }
            console.log(data)
            if ([401, 403].indexOf(data.status) !== -1) {
                handleLoginFailure()
    
                return Promise.reject({ msg: res.data.msg, res, data, toLogin: true })
            } else if (data.code === 0) {

                return Promise.resolve(data, res)
            } else if (data.code === 1) {
				uni.hideLoading()
                return Promise.reject({
                    msg: res.data.message,
                    res,
                    data
                })
            } else {
				uni.hideLoading()
                return Promise.reject({ msg: res.data.message, res, data })
            }
        }).catch(error => {
			uni.hideLoading()
            return Promise.reject(error)
        })
}

/**
 * http 请求基础类
 * 参考文档 https://www.kancloud.cn/yunye/axios/234845
 *
 */
const request = ['post', 'put', 'patch'].reduce((request, method) => {
    /**
     *
     * @param url string 接口地址
     * @param data object get参数
     * @param options object axios 配置项
     * @returns {AxiosPromise}
     */
    request[method] = (url, data = {}, options = {}) => {
        return baseRequest(Object.assign({ url, data, method }, defaultOpt, options))
    }
    return request
}, {});

['get', 'delete', 'head'].forEach(method => {
    /**
     *
     * @param url string 接口地址
     * @param params object get参数
     * @param options object axios 配置项
     * @returns {AxiosPromise}
     */
    request[method] = (url, params = {}, options = {}) => {
        return baseRequest(Object.assign({ url, params, method }, defaultOpt, options))
    }
})

export default request