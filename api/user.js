import request from '@/utils/request'

/**
 * 省市区
 */
export function getCity(data) {
    return request.get('/city_list', data, {
        // return request.get("/citys", data, {
        login: false,
    })
}

export function district(data) {
    // return request.get("/city_list", data, {
    return request.get('/citys', data, {
        login: false,
    })
}

/**
 * 用户登录
 * @param data object 用户账号密码
 */
export function login(data) {
    return request.post('api/login', data, {
        login: false,
    })
}

/**
 * 申请接单
 * @param data object 
 */
export function getapplyWorker(data) {
    return request.post('api/applyWorker', data, {
        login: true,
    })
}
/**
 * 用户手机号登录
 * @param data object 用户手机号 也只能
 */
export function loginMobile(data) {
    return request.post('api/login', data, {
        login: false,
    })
}


/**
 * 用户发送验证码
 * @param data object
 */
export function registerVerify(data) {
    return request.post('api/send_verifyCode', data, {
        login: false,
    })
}

/**
 * 修改资料
 * @param data 
 */
export function getupdateWorker(data) {
    return request.post('api/updateWorker', data)
}

/**
 * 实名认证
 * @param data object 用户手机号 验证码 密码
 */
export function setAuthorization(data) {
    return request.post('api/setAuthorization', data, {
        login: true,
    })
}


/*
 * 个人中心
 * */
export function getUser() {
    return request.get('/user')
}

/*
 * 用户信息
 * */
export function getUserInfo() {
    return request.post('api/getUserData', {
        login: false,
    })
}

/*
 * 协议
 * */
export function getAgreement(data) {
    return request.post('api/getAgreement', data, {
        login: true,
    })
}




/*
 * 余额充值
 * */
export function getRechargePay(data) {
    return request.post('api/RechargePay', data, {
        login: true,
    })
}






/*
 * 小程序登陆
 * */
export function wxappAuth(data) {
    return request.post('/wxapp/auth', data, {
        login: false,
    })
}

/*
 * 充值记录
 * */
export function getRechargeLog(data) {
    return request.post('api/RechargeLog', data || {})
}


/*
 * 用户评论
 * */
export function getCommentWorker(data) {
    return request.post('api/CommentWorker', data)
}

/**
 * 修改用户头像
 */
export function changeHead(data){
	return request.post('api/updateUserInfo',data,{
		login: true,
	})
}