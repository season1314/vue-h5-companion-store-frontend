/*
 * 订单确认
 * */

import request from "@/utils/request";

/**
 * 轮播图

 * @returns {*}
 */
export function getAdvertList() {
    return request.post("api/getAdvertList");
}

/**
 * 打赏订单
 */
export function getRewardWorker(data) {
    return request.post("api/RewardWorker", data);
}


/**
 * 订单列表
 * @returns {*}
 */
export function getOrderList(data) {
    return request.post("api/getUserOrderList", data);
}

/**
 * 员工列表
 * @returns {*}
 */
export function getWorkerList(data) {
    return request.post("api/getWorkerList", data);
}

/**
 * 价格标签
 * @returns {*}
 */
export function getWorkerTagList() {
    return request.post("api/getWorkerTagList");
}


/**
 * 删除订单
 * @returns {*}
 */
export function getUserHanleOrder(data) {
    return request.post("api/UserHanleOrder", data);
}

/**
 * 订单详情
 * @returns {*}
 */
export function orderDetail(data) {
    return request.post("api/getUserOrderInfo", data);
}


/**
 * 员工订单列表
 * @returns {*}
 */
export function getWorkerOrderList(params) {
    return request.post("api/getWorkerOrderList", params);
}

/**
 * 员工订单详情
 * @returns {*}
 */
export function getWorkerOrderInfo(data) {
    return request.post("api/getWorkerOrderInfo", data);
}
/**
 * 订单处理
 * @returns {*}
 */

export function getWorkerHanleOrder(data) {
    return request.post("api/WorkerHanleOrder", data);
}
/**
 * 约见订单
 * @param price
 * @returns {*}
 */
export function getCreateWorkerOrder(data) {
    return request.post("api/CreateWorkerOrder", data);
}
/**
 * 计算路费
 * @param
 * @returns {*}
 */
export function getCalcTrave(data) {
    return request.post("api/calcTrave", data);
}

/**
 * 续时订单
 * @param
 * @returns {*}
 */
export function getCreateWorkerRenewOrder(data) {
    return request.post("api/CreateWorkerRenewOrder", data);
}

/**
 * 订单支付数据
 * @param
 * @returns {*}
 */
export function getPayData(data) {
    return request.post("api/getPayData", data);
}

/**
 * 修改状态
 * @param
 * @returns {*}
 */
export function getUddateWorkerStatus(data) {
    return request.post("api/uddateWorkerStatus", data);
}