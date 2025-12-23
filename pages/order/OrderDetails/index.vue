<!-- 用户订单详情页 -->
<template>
	<view class="order-details" style="width:96%;margin-left:2%;padding-bottom:20px;border-radius:8px">
		<view style="width:100%;border-radius:8px;overflow:hidden;margin-top:20px;">
			<OrderGoods :cartInfo="orderInfo || {}"></OrderGoods>
			<view class="wrapper" style="border-top: 0.5px solid rgba(0,0,0,0.1);margin-top:0;border-radius:8px">
				<view class="pictrue" v-if="orderInfo.worker" style="margin:0;">
					<image :src="orderInfo.worker.avatar" v-if="orderInfo.worker.avatar"
						style="width:80rpx;height:80rpx;border-radius:5px" />
					<image v-else src="@/static/logo.png" style="width:90rpx;height:90rpx;border-radius:5px"></image>
					<view
						style="margin-left:10px;height:90rpx;display:flex;flex-direction:column;justify-content:space-between;">
						<view style="display:flex">
							<view style="font-size:16px;margin-left:5rpx">
								{{orderInfo.worker.nick_name}}
							</view>
						</view>
						<view>
							<view style="display:flex">
								<view>
									<image src="@/static/gril.png" style="width:16px;height:16px" />
								</view>
								<view style="font-size:16px;margin-left:5rpx">
									{{orderInfo.worker.age}}/{{orderInfo.worker.weight}}/{{orderInfo.worker.stature}}
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="item " style="margin-top:10px">
					<view style="color:#868686;margin:10rpx 0">约见地址：{{ orderInfo.address || '' }}</view>
				</view>
				<view style="font-size:16px;font-weight:700;margin-top:20px;">使用信息：</view>
				<view class="item" style="min-height:150px;display:flex;justify-content:center;flex-direction:column;">
					<view v-if="orderInfo.status==0">
						<view style="color:#333;text-align:center;font-size:16px;font-weight:600;margin:20px 0">请点击支付车费
						</view>
						<view class="bnt bg-color-pink" @click="gopay">确认支付</view>
					</view>
					<view v-if="orderInfo.status==2">
						<view style="color:#333;text-align:center;font-size:16px;font-weight:600;margin:20px 0">请点击支付服务费
						</view>
						<view class="bnt bg-color-pink" @click="gopay">确认支付</view>
					</view>
					<view v-if="orderInfo.status==1">
						<view style="color:#000;text-align:center;font-size:16px;font-weight:600;margin:10rpx 0">等待达人接单
						</view>
					</view>
					<view v-if="orderInfo.status==4" style="display:flex;flex-direction:column;align-items:center;">
						<view style="color:#000;text-align:center;font-size:14px;font-weight:600;margin:10rpx 0">服务剩余时间
						</view>
						<view style="font-weight:600;margin:10rpx 0;font-size:24px">
							<uni-countdown color="#868686" splitorColor="#868686" :font-size="24" :second="second" :show-day="false"/>
						</view>
						<view class="bnt bg-color-pink" @click="Continuation" style="margin-top:10px;">续时</view>
					</view>
					<view v-if="orderInfo.status==3">
						<view style="color:#000;text-align:center;font-size:16px;font-weight:600">核销码
						</view>
						<view style="color:#868686;text-align:center;font-size:24px;margin:10rpx 0">{{ orderInfo.code || '' }}</view>
					</view>
					<view v-if="orderInfo.status==5">
						<view style="color:#000;text-align:center;font-size:16px;font-weight:600;margin:10rpx 0">订单已完成
						</view>
						<view style="color:#000;text-align:center;font-size:16px;font-weight:600;margin:10rpx 0">
							合计:{{ orderInfo.trave+orderInfo.amount || '' }}</view>
					</view>
					<view v-if="orderInfo.status==6">
						<view style="color:#000;text-align:center;font-size:16px;font-weight:600;margin:10rpx 0">达人拒绝接单
						</view>
					</view>
				</view>
				<view style="font-size:16px;font-weight:700;margin-top:40px">订单信息：</view>
				<view class="item acea-row row-between">
					<view>达人路费：</view>
					<view class="conter">￥{{ orderInfo.trave|| '' }}</view>
				</view>
				<view class="item acea-row row-between">
					<view>支付状态：</view>
					<view class="conter">{{ getStatus(orderInfo) }}</view>
				</view>
				<view class="item acea-row row-between">
					<view>下单时间：</view>
					<view class="conter">{{ orderInfo.create_time }}</view>
				</view>
				<view class="item acea-row row-between">
					<view>服务费用：</view>
					<view class="conter">￥{{ orderInfo.amount || '' }}</view>
				</view>
				<!-- <view class="item acea-row row-between">
        <view>接单状态：</view>
        <view class="conter">{{ orderInfo.mark || '' }}</view>
      </view> -->
				<view class="item acea-row row-between">
					<view>服务时长：</view>
					<view class="conter">{{ orderInfo.num || '' }}小时</view>
				</view>
				<!-- <view class="item acea-row row-between">
        <view>下单时间：</view>
        <view class="conter">{{ orderInfo.mark || '' }}</view>
      </view> -->
			</view>
		</view>
		<Payment v-model="pay" :types="payType" @checked="toPay" :balance="orderInfoData.money"></Payment>
		<view>
			<uni-popup ref="popup" style="background-color:#fff">
				<view style="margin-top: 10px;background-color:#fff" class="popups">
					<view class="popups-title">
						续时
					</view>
					<view class="popups-info">
						<view style='display:flex;justify-content:center'>
							续约时长: <uni-number-box @change="changeValue" :min='1' :max='8' v-model="vModelValue" />
						</view>
					</view>

					<view class="popups-btn">
						<view class="popups-btnon" @click="cancelDa">
							取消
						</view>
						<view class="popups-line"></view>
						<view class="popups-btnpa" @click="confrimDa">
							确定
						</view>
					</view>
				</view>

			</uni-popup>

		</view>
		<!-- <view
      class="geoPage"
      v-if="mapShow"
    >
      <iframe
        width="100%"
        height="100%"
        frameborder="0"
        scrolling="no"
        :src="'https://apis.map.qq.com/uri/v1/geocoder?coord=' + system_store.latitude + ',' +system_store.longitude +'&referer=' +mapKey"
      ></iframe>
    </view> -->
	</view>
</template>

<script>
	import OrderGoods from "@/components/OrderGoods";
	import {
		orderDetail,
		getCreateWorkerRenewOrder, //续费
		getPayData, //支付订单
	} from "@/api/order";
	import Payment from "@/components/Payment";
	import {
		isWeixin,
		copyClipboard,
		dataFormat
	} from "@/utils";
	import {
		mapGetters
	} from "vuex";

	import {
		cancelOrderHandle,
		takeOrderHandle,
		delOrderHandle,
		payOrderHandle,
	} from "@/libs/order";
	// import { wechatEvevt } from "@/libs/wechat";

	const NAME = "OrderDetails";
	const STATUS = [
		"未支付路费",
		"未接单",
		"未支付服务费",
		"待核销",
		"进行中",
		"已完成",
	];
	export default {
		name: NAME,
		components: {
			OrderGoods,
			Payment,
		},
		data: function() {
			return {
				offlinePayStatus: 2,
				orderTypeName: "普通订单",
				orderTypeNameStatus: true,
				offlineStatus: true,
				id: "",
				orderInfo: {},
				status: {},
				vModelValue: 1,
				pay: false,
				payType: ["yue", "weixin"],
				isIntegral: false,
				// day: "", //天
				// hours: "", //时
				// minute: "", //分
				second: 0, //秒
				flag: false,
				order_type: "",
				orderInfoData: {}, //订单支付数据
			};
		},
		computed: {
			...mapGetters(["userInfo"]),
		},
		onLoad(options) {
			document.title = "订单详情";
		},
		onShow() {
			this.id = this.$yroute.query.id;
			this.getDetail();
			this.nowtime = new Date();
		},
		methods: {
			gopay() {
				this.pay = true;
				this.getPayData({
					order_id: this.id,
					order_type: this.orderInfo.order_type,
				});
			},

			// 订单支付数据
			getPayData(order) {
				getPayData({
					order_id: order.order_id,
					order_type: order.order_type,
				}).then((res) => {
					this.orderInfoData = res;
					this.order_id = res.data.id;
					this.order_type = res.data.order_type;
				});
			},
			//   续时
			Continuation() {
				this.$refs.popup.open();
			},
			cancelDa() {
				this.$refs.popup.close();
			},
			confrimDa() {
				this.isIntegral = true
				getCreateWorkerRenewOrder({
						order_id: this.id,
						hour: this.vModelValue,
					})
					.then((res) => {
						this.$refs.popup.close();
						this.pay = true;
						this.order_id = res.order_id;
						this.order_type = res.order_type;
						this.getPayData(res);

						uni.showToast({
							title: res.message,
							icon: "none",
							duration: 2000,
						});
					})
					.catch((err) => {
						uni.showToast({
							title: err.data.message,
							icon: "none",
							duration: 2000,
						});
					});
			},
			changeValue(value) {
				this.vModelValue = value;
			},
			getStatus(order) {
				return STATUS[order.status];
			},
			// timeDown() {
			// 	const endTime = new Date();
			// 	console.log(this.orderInfoData.create_time)
			// 	const nowTime = new Date(this.orderInfo.create_time.replace(/-/g, "/"));
			// 	let leftTime = parseInt((endTime.getTime() - nowTime.getTime()) / 1000);
			// 	let d = parseInt(leftTime / (24 * 60 * 60));
			// 	let h = this.formate(parseInt((leftTime / (60 * 60)) % 24));
			// 	let m = this.formate(parseInt((leftTime / 60) % 60));
			// 	let s = this.formate(parseInt(leftTime % 60));
			// 	//   if (leftTime <= 0) {
			// 	//     this.flag = true;
			// 	//     this.$emit("time-end");
			// 	//   }
			// 	this.day = d; //天
			// 	this.hours = h; //时
			// 	this.minute = m; //分
			// 	this.second = s; //秒
			// },
			// formate(time) {
			// 	if (time >= 10) {
			// 		return time;
			// 	} else {
			// 		return `0${time}`;
			// 	}
			// },

			getDetail() {
				const id = this.id;
				if (!id) {
					uni.showToast({
						title: "订单不存在",
						icon: "none",
						duration: 2000,
					});
					return;
				}
				orderDetail({
						order_id: id
					})
					.then((res) => {
						if (res.data) {
							this.orderInfo = res.data;
							if(res.data.status == 4){
								this.second = res.data.min
							}
						} else {
							uni.showToast({
								mask: true,
								duration: 2000,
								title: '支付成功',
								icon: 'none',
							})
							setInterval(() => {
								uni.navigateBack()
							}, 2000);
						}
					})
					.catch((err) => {
						uni.showToast({
							title: err.response.data.msg,
							icon: "none",
							duration: 2000,
						});
					});
			},
			async toPay(type) {
				let data;
				if (type == "yue") {
					data = {
						order_id: this.order_id,
						order_type: this.order_type,
						money: this.orderInfoData.data.amount || 0, //余额支付金额
						openid: "", //登录时保存到用户信息中可以不传
					};
				} else {
					data = {
						order_id: this.order_id,
						order_type: this.order_type,
						money: "", //余额支付金额
						openid: "", //登录时保存到用户信息中可以不传
					};
				}

				await payOrderHandle(data, this.isIntegral ? this.id : this.order_id);
			},
		},
	};
</script>

<style scoped lang="less">
	.pictrue {
		display: flex;
		margin: 40rpx 0;
	}

	.bnt {
		width: 1.76 * 100rpx;
		height: 0.6 * 100rpx;
		text-align: center;
		line-height: 0.6 * 100rpx;
		border-radius: 0.5 * 100rpx;
		color: #a70011;
		margin: 0 auto;
		font-size: 0.27 * 100rpx;
	}

	.geoPage {
		position: fixed;
		width: 100%;
		height: 100%;
		top: 0;
		z-index: 10000;
	}

	.order-details .writeOff {
		background-color: #fff;
		margin-top: 0.13 * 100rpx;
		padding-bottom: 0.3 * 100rpx;
	}

	.order-details .writeOff .title {
		font-size: 0.3 * 100rpx;
		color: #282828;
		height: 0.87 * 100rpx;
		border-bottom: 1px solid #f0f0f0;
		padding: 0 0.3 * 100rpx;
		line-height: 0.87 * 100rpx;
	}

	.order-details .writeOff .grayBg {
		background-color: #f2f5f7;
		width: 5.9 * 100rpx;
		height: 3.84 * 100rpx;
		border-radius: 0.2 * 100rpx 0.2 * 100rpx 0 0;
		margin: 0.5 * 100rpx auto 0 auto;
		padding-top: 0.55 * 100rpx;
	}

	.order-details .writeOff .grayBg .pictrue {
		width: 2.9 * 100rpx;
		height: 2.9 * 100rpx;
		margin: 0 auto;
	}

	.order-details .writeOff .grayBg .pictrue img {
		width: 100%;
		height: 100%;
		display: block;
	}

	.order-details .writeOff .gear {
		width: 5.9 * 100rpx;
		height: 0.3 * 100rpx;
		margin: 0 auto;
	}

	.order-details .writeOff .gear img {
		width: 100%;
		height: 100%;
		display: block;
	}

	.order-details .writeOff .num {
		background-color: #f0c34c;
		width: 5.9 * 100rpx;
		height: 0.84 * 100rpx;
		color: #282828;
		font-size: 0.48 * 100rpx;
		margin: 0 auto;
		border-radius: 0 0 0.2 * 100rpx 0.2 * 100rpx;
		text-align: center;
		padding-top: 0.04 * 100rpx;
	}

	.order-details .writeOff .rules {
		margin: 0.46 * 100rpx 0.3 * 100rpx 0 0.3 * 100rpx;
		border-top: 0.01 * 100rpx solid #f0f0f0;
		padding-top: 0.1 * 100rpx;
	}

	.order-details .writeOff .rules .item {
		margin-top: 0.15 * 100rpx;
	}

	.order-details .writeOff .rules .item .rulesTitle {
		font-size: 0.28 * 100rpx;
		color: #282828;
	}

	.order-details .writeOff .rules .item .rulesTitle .iconfont {
		font-size: 0.3 * 100rpx;
		color: #333;
		margin-right: 0.08 * 100rpx;
		margin-top: 0.05 * 100rpx;
	}

	.order-details .writeOff .rules .item .info {
		font-size: 0.28 * 100rpx;
		color: #999;
		margin-top: 0.05 * 100rpx;
	}

	.order-details .writeOff .rules .item .info .time {
		margin-left: 0.2 * 100rpx;
	}

	.order-details .map {
		height: 0.86 * 100rpx;
		font-size: 0.3 * 100rpx;
		color: #282828;
		line-height: 0.86 * 100rpx;
		border-bottom: 0.01 * 100rpx solid #f0f0f0;
		margin-top: 0.13 * 100rpx;
		background-color: #fff;
		padding: 0 0.3 * 100rpx;
	}

	.order-details .map .place {
		font-size: 0.26 * 100rpx;
		width: 1.76 * 100rpx;
		height: 0.5 * 100rpx;
		border-radius: 0.25 * 100rpx;
		line-height: 0.5 * 100rpx;
		text-align: center;
	}

	.order-details .map .place .iconfont {
		font-size: 0.27 * 100rpx;
		height: 0.27 * 100rpx;
		line-height: 0.27 * 100rpx;
		margin: 0.02 * 100rpx 0.03 * 100rpx 0 0;
	}

	.order-details .address .name .iconfont {
		font-size: 0.34 * 100rpx;
		margin-left: 0.1 * 100rpx;
	}

	.pay {
		font-size: 17px;
		color: #5c0400;
		font-weight: bold;
		height: 43px;
		border-radius: 21px;
		background-color: #ffd8d6;
		background: -moz-linear-gradient(to right, #f35447 0%, #ff8e3c 100%);
		text-align: center;
		line-height: 43px;
		margin-top: 23px;
	}

	.popups {
		width: 640rpx;
		height: 350rpx;

		&-title {
			font-size: 17px;
			font-weight: 600;
			text-align: center;
			padding: 44rpx 0;
		}

		&-info {
			padding: 5rpx 48rpx;
			opacity: 0.8;
			font-size: 14px;
			width: 80%;
			margin: 0 auto;
			margin-bottom: 50rpx;
		}

		&-btn {
			display: flex;
			margin-top: 10rpx 0;
			border-top: 1px solid #ccc;
			align-items: center;
			height: 120rpx;
			font-size: 17px;
			font-weight: 600;
		}

		&-btnon {
			width: 50%;
			text-align: center;
		}

		&-btnpa {
			width: 50%;
			color: #576b95;
			text-align: center;
		}

		&-line {
			border-right: 1px solid #ccc;
			height: 80rpx;
			font-size: 17px;
		}
	}
</style>