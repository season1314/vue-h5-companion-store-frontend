import {
	cancelOrder,
	takeOrder,
	delOrder,
	payOrder,
	getSubscribeTemplate
} from "@/api/order";
import {
	getPayOrder
} from "@/api/public";
import dialog from "@/utils/dialog";
import {
	wxPay
} from "@/mixins/mixin";

import {
	_router
} from '@/utils'
// #ifdef H5
var jWeixin = require('jweixin-module')
//#endif
export function cancelOrderHandle(orderId) {
	return new Promise((resolve, reject) => {
		uni.showModal({
			title: '提示',
			content: '确认取消该订单?',
			success(res) {
				if (res.confirm) {
					cancelOrder(orderId)
						.then(res => {
							uni.showToast({
								title: '取消成功',
								icon: 'success',
								duration: 2000
							});
							resolve(res);
						})
						.catch(err => {
							uni.showToast({
								title: '取消失败',
								icon: 'none',
								duration: 2000
							});
							reject(err);
						});
				} else if (res.cancel) {}
			}
		})
	});
}

export function takeOrderHandle(orderId) {
	return new Promise((resolve, reject) => {
		takeOrder(orderId)
			.then(res => {
				uni.showToast({
					title: '收货成功',
					icon: 'success',
					duration: 2000
				});
				resolve(res);
			})
			.catch(err => {
				uni.showToast({
					title: '收货失败',
					icon: 'none',
					duration: 2000
				});
				reject(err);
			});
	});
}

export function delOrderHandle(orderId) {
	return new Promise((resolve, reject) => {
		dialog.confirm({
			mes: "确认删除该订单?",
			opts() {
				delOrder(orderId)
					.then(res => {
						uni.showToast({
							title: '删除成功',
							icon: 'success',
							duration: 2000
						});
						resolve(res);
					})
					.catch(err => {
						uni.showToast({
							title: '删除失败',
							icon: 'none',
							duration: 2000
						});
						reject(err);
					});
			}
		});
	});
}

// 使用订单号进行支付
export async function payOrderHandle(data, order_id) {
	return new Promise((resolve, reject) => {

		uni.showLoading({
			title: "支付中",
			mask: true
		});
		getPayOrder(data).then(async res => {
			console.log(data.order_type)
				if (res.id == 0) {
					if (data.order_type == "RewardOrder") {
						uni.showToast({
							title: '打赏成功',
							icon: 'none',
							duration: 2000,
						})
						return
					} else {
						uni.showToast({
							title: '支付成功',
							icon: 'none',
							duration: 2000,
						})
						uni.navigateTo({
							url: "/pages/order/OrderDetails/index?id=" + order_id
						})
						uni.hideLoading()
						let time = setTimeout(() => {
							clearTimeout(time)
							resolve('success')
						}, 3000)
					}
				} else {
					await handleOrderPayResults(res.orderInfo, order_id)
					resolve()
				}

			})
			.catch(err => {
				reject()
				uni.hideLoading()
				uni.showToast({
					title: err.msg || '订单支付失败',
					icon: "none",
					duration: 2000,
				});
			});
	});
}

// 处理调用支付接口的逻辑
export function handleOrderPayResults(data, order_id) {
	let that = this
	return new Promise((resolve, reject) => {
		jWeixin.chooseWXPay({
			...data,
			success: success => {
					console.log(data.order_type)
				if (data.order_type == "RewardOrder") {
					uni.showToast({
						title: '打赏成功',
						icon: 'none',
						duration: 2000,
					})
					return
				} else {
					uni.showToast({
						title: '支付成功',
						icon: 'none',
						duration: 2000,
					})
					uni.navigateTo({
						url: "/pages/order/OrderDetails/index?id=" + order_id
					})
					uni.hideLoading()
					let time = setTimeout(() => {
						clearTimeout(time)
						resolve('success')
					}, 3000)
				}

			},
			// 支付取消回调函数
			cancel: (res) => {
				uni.hideLoading()
			},
			fail: error => {
				uni.hideLoading()
				if (error.errMsg == 'requestPayment:fail cancel') {
					uni.showToast({
						title: '已取消支付',
						icon: 'none',
						duration: 5000
					})
				} else {
					uni.showToast({
						title: error || error.msg,
						icon: 'none',
						duration: 5000
					})
				}
				reject(error)
			}
		})
	})
}



export function goOrderDetails(id, type) {
	// 创建订单时跳转到详情
	if (type == 'create') {
		console.log(_router)
		_router.replace({
			path: "/pages/order/OrderDetails/index",
			query: {
				id
			},
		});
	}
}