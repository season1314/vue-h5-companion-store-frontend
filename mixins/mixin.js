// #ifdef H5
var jWeixin = require('jweixin-module')
//#endif
import {
	isWeixin
} from '@/utils'
import {
	getWxSign,
	getWxAuthorize
} from "@/api/public";
import logo from "@/static/logo.jpg"
export default {
	data() {
		return {}
	},
	onLoad(e) {
		// if (isWeixin) {
		// 	this.getCode(e)
		// }
	},
	onShow() {
		// if (isWeixin) {
		// 	this.getWxSign();
		// }
	},
	methods: {
		shareAppMessage() {
			jWeixin.updateAppMessageShareData({
				title: '77陪玩', // 分享标题
				desc: '哈喽,我是77陪玩,可以选择心仪小姐姐,带你重温初恋的感觉！', // 分享描述
				link: 'https://h5.qiqidaowan.shop/pages/user/User/index', // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
				imgUrl: 'https://api.qiqidaowan.shop/img/logo.jpg', // 分享图标
				success: function() {
					// 设置成功
				}
			})

		},
		shareTimeline() {
			jWeixin.updateTimelineShareData({
				title: '', // 分享标题 
				link: '', // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
				imgUrl: '', // 分享图标
				success: function() {
					// 设置成功
				}
			})

		},
		async wxPay(option) {
			return new Promise((resolve, reject) => {
				jWeixin.chooseWXPay({
					...option,
					success: success => {
						uni.showToast({
							title: '支付成功',
							icon: 'none',
							duration: 5000,
						})
						let time = setTimeout(() => {
							clearTimeout(time)
							resolve('success')
						}, 3000)
					},
					fail: error => {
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
			});
		},
		initUrlStr() {
			var r = window.location.search.substring(1)
			if (r) {
				r = decodeURI(r);
				var json = "{";
				var arr = r.split("&");
				for (var i = 0; i < arr.length; i++) {
					var arri = arr[i].split("=");
					json += arri[0] + ":'" + arri[1] + "'";
					if (i != arr.length - 1) {
						json += ",";
					}
				}
				json += "}";
				return eval("(" + json + ")");
			} else {
				var json = {};
				return json;
			}
		},
		async getCode(e) {
			let redirect_uri = encodeURIComponent(location
				.href);
			let appid = "wx5e42a6c22dae0a0f";
			let url =
				`https://open.weixin.qq.com/connect/oauth2/authorize?appid=${appid}&redirect_uri=${redirect_uri}&response_type=code&scope=snsapi_base&state=123#wechat_redirect`
			let getOPenid = uni.getStorageSync('storage_openid')
			let json = this.initUrlStr()
			console.log(json);
			let code = json.code
			if (!(e && code)) {
				if (!getOPenid) {
					document.location.replace(url);
				}
			} else {
				let res = await getWxAuthorize(code);
				if (res.code == 0) {
					uni.setStorageSync('storage_openid', res.openid);
				}
			}
		},
		async getWxSign() {
			let that = this
			let url = location.href;
			const res = await getWxSign();
			if (res.code == 0) {
				console.log(res)
				let data = res.data;
				jWeixin.config({
					debug: data
						.debug, // 开启调试模式,调用的所有 api 的返回值会在客户端 alert 出来，若要查看传入的参数，可以在 pc 端打开，参数信息会通过 log 打出，仅在 pc 端时才会打印。
					appId: data.appId, // 必填，公众号的唯一标识
					timestamp: data.timestamp, // 必填，生成签名的时间戳
					nonceStr: data.nonceStr, // 必填，生成签名的随机串
					signature: data.signature, // 必填，签名
					jsApiList: data.jsApiList // 必填，需要使用的 JS 接口列表
				});
				jWeixin.ready(function() {
					that.shareAppMessage()
					console.log('res', '$$$$$$$')
				});
			}
		}
	}
}