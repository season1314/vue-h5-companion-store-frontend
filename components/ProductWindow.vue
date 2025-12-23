<template>
	<view>
		<view class="aadress" :class="attr.cartAttr === true ? 'on' : ''">
			<view class="textpic ">

				<view class="iconfont icon-guanbi" @click="closeAttr"></view>
			</view>

			<view class="line">
				<view class="pictrue" @click="changeAdress">
					<view class="name">
						选择地址
					</view>
					<view class="addr" style="display:flex;justify-content: space-between;">
						<view style="margin:auto 0;font-size:12px">
							{{nameAddess}}
						</view>
						<view style="font-size:24px;opcity:0.5">></view>
					</view>

				</view>
			</view>

			<view class="text">

				<view class="name">

					<view>和TA一起玩</view>
				</view>

				<view class="star">

					<view v-for="(item,index) in list" :key="index" @click="changeIndex(index)"
						:class="courrent==index?'list active':'list'" style="margin:6px;">
						{{item.name}}
					</view>

				</view>

			</view>
			<view class="productWinList">
				价格:<text>{{attr.workerInfo.price}}</text> (3小时起)
			</view>
			<view class="productWinList">

				<view style='display:flex;justify-content:center'>
					服务时长: <uni-number-box @change="changeValue" :min='3' :max='8' v-model="vModelValue" />
				</view>

			</view>

			<view class="paynum">
				<view class="title">路费合计:<text>￥{{parseFloat(nowMoney).toFixed(2)}}</text></view>
				<view class="pay" @click="gopay()">马上支付</view>
			</view>

		</view>
		<view>
			<uni-popup ref="popup" style="background-color:#fff,z-index:999">
				<view style="margin-top: 10px;background-color:#fff;z-index:999" class="popups">
					<view class="popups-title">
						订单详情
					</view>
					<view class="popups-info">
						里程路费（按照往返打车计算)
					</view>
					<view class="popups-info">
						路费:{{parseFloat(nowMoney).toFixed(2)}}(元)
					</view>
					<view class="popups-info">
						见面地址:
					</view>
					<view class="popups-info" style="font-size:12px;height:80rpx">
						{{nameAddess}}
					</view>
					<view class="popups-btn">
						<view class="popups-btnon" @click="getthink">
							我在想想
						</view>
						<view class="popups-line"></view>
						<view class="popups-btnpa" @click="getpayL">
							支付路费
						</view>
					</view>
				</view>

			</uni-popup>

		</view>
		<Payment v-model="pay" :types="payType" @checked="toPay" :balance="userInfo.users.money"></Payment>
		<view class="mask" @touchmove.prevent :hidden="attr.cartAttr === false" @click="closeAttr"></view>
	</view>
</template>
<script>
	// #ifdef H5
	var jWeixin = require("jweixin-module");
	//#endif
	import Payment from "@/components/Payment";
	import {
		mapGetters
	} from "vuex";
	import {
		getCreateWorkerOrder,
		getCalcTrave,
		getPayData
	} from "@/api/order";
	import {
		getWxSign,
	} from "@/api/public";
	import {
		payOrderHandle
	} from "@/libs/order";
	import myMixins from "@/mixins/mixin.js";
	export default {
		name: "ProductWindow",
		mixins: [myMixins],
		props: {
			isIntegral: Boolean,
			attr: {
				type: Object,
				default: () => {},
			},
			cartNum: {
				type: Number,
				default: () => {},
			},
		},
		components: {
			Payment,
		},
		computed: mapGetters(["userInfo"]),
		data: function() {
			return {
				pay: false,
				payType: ["yue", "weixin"],
				nowMoney: 0,
				vModelValue: 3,
				nameAddess: "",
				// 校验表单数据
				valiFormData: {
					name: "",
					type: "",
				},
				list: [{
						name: "逛街看电影",
					},
					{
						name: "美食探店",
					},
					{
						name: "密室剧本杀",
					},
					{
						name: "体育运动",
					},
					{
						name: " 电竞网咖",
					},
					{
						name: "清吧酒吧",
					},
					{
						name: "   量贩k歌",
					},
					{
						name: " 吃喝玩乐",
					},
				],
				courrent: 0,
				order_id: "",
				order_type: "",
				titleProject: "逛街看电影",
				AddresDetail: {},
				location: []
			};
		},
		onLoad() {
			this.getCalcTrave()
		},
		mounted() {
			let that = this;
			uni.$on("selectAddress", function(res) {
				that.attr.cartAttr = true;
				that.AddresDetail = res;
				that.nameAddess = res.name;
				that.getCalcTrave()
			});
		},
		// computed:{
		// cartNum:function(){
		//     return  this.attr.productSelect.riseNumber
		// }
		//   },
		methods: {
			// 订单支付数据
			getPayData(order) {
				getPayData({
					order_id: order.order_id,
					order_type: order.order_type,
				}).then((res) => {
					this.orderInfo = res;
				});
			},
			getCalcTrave() {
				uni.showLoading({
					title: '计价中...',
					mask: true,
				})
				if (this.AddresDetail.address == undefined) {
					uni.hideLoading()
					return
				} else {
					this.location = this.AddresDetail.location.split(",");
				}
				let data = {
					w_id: this.attr.workerInfo.id,
					lat: this.location[1],
					lng: this.location[0],
				};
				getCalcTrave(data).then((res) => {
							this.nowMoney = res.trave;
							uni.hideLoading()
						}).catch((err) => {
							uni.showToast({
								duration:2000,
								title:'小姐姐的信号弱，无法获得具体位置',
								icon:'none'
							})
						});
					},
					changeValue(value) {
						this.vModelValue = value;
					},
					//   选择
					changeIndex(index) {
						this.courrent = index;
						this.titleProject = this.list[index].name;
					},
					// 选择地址
					changeAdress() {
						if (this.$util.position.length < 2) {
							this.getWxSign()
						} else {
							uni.showLoading({
								mask: true,
								title: '打开地图中...'
							})
							setTimeout(() => {
								this.$yrouter.push({
									path: "/pages/mapA/index",
								});
								uni.hideLoading()
							}, 1000);
						}
					},
					// 我在想想
					getthink() {
						this.$refs.popup.close();
					},
					// 路费
					getpayL() {
						this.pay = true;
						this.$refs.popup.close();
					},
					cancelAdd() {
						this.areaShow = false;
					},
					confirmAdd() {
						this.areaShow = false;
					},
					gopay() {
						let data;
						if (this.AddresDetail.address == undefined) {
							data = {
								w_id: this.attr.workerInfo.id,

								address: this.name,

								lat: this.location.latitude,

								lng: this.location.longitude,

								title: this.titleProject,
								hour: this.vModelValue,
							};
						} else {
							let location = this.AddresDetail.location.split(",");
							data = {
								w_id: this.attr.workerInfo.id,

								address: this.AddresDetail.address,

								lat: location[1],

								lng: location[0],

								title: this.titleProject,
								hour: this.vModelValue,
							};
						}
						getCreateWorkerOrder(data)
							.then((res) => {
								(this.order_id = res.order_id), (this.order_type = res.order_type);
								this.getPayData({
									order_id: res.order_id,
									order_type: res.order_type,
								});
								this.$refs.popup.open();
								this.attr.cartAttr = false;
							})
							.catch((err) => {
								uni.showToast({
									title: err.msg || err.response.data.msg || err.response.data.message,
									icon: "none",
									duration: 2000,
								});
							});
						return;
					},

					closeAttr: function() {
						this.attr.cartAttr = false;
					},
					CartNumDes: function() {
						this.$emit("changeFun", {
							action: "ChangeCartNum",
							value: false
						});
					},
					CartNumAdd: function() {
						this.$emit("changeFun", {
							action: "ChangeCartNum",
							value: 1
						});
					},
					async toPay(type) {
							let getOPenid = uni.getStorageSync("storage_openid");
							let data;
							if (type == "yue") {
								data = {
									order_id: this.order_id,
									order_type: this.order_type,
									money: this.orderInfo.data.amount || 0, //余额支付金额
									openid: getOPenid, //登录时保存到用户信息中可以不传
								};
							} else {
								data = {
									order_id: this.order_id,
									order_type: this.order_type,
									money: "", //余额支付金额
									openid: getOPenid, //登录时保存到用户信息中可以不传
								};
							}
							await payOrderHandle(data, this.order_id);
						},
						async getWxSign() {
							uni.showLoading({
								mask: true,
								title: '定位中...'
							})
							let that = this
							let url = location.href;
							const res = await getWxSign();
							if (res.code == 0) {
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
									jWeixin.getLocation({
										type: "wgs84",
										success: (res) => {
											uni.showLoading({
												mask: true,
												title: '打开地图中...'
											})
											that.$util.setPosition([res.longitude, res.latitude])
											setTimeout(() => {
												that.$yrouter.push({
													path: "/pages/mapA/index",
												});
												uni.hideLoading()
											}, 1000);
										},
										fail: function(err) {
											console.log(err)
											return
										},
									});

								});
							}
						}
			},
		};
</script>
<style scoped lang="less">
	.popinout {
		background-color: #fff;
	}

	.popups {
		width: 640rpx;
		height: 480rpx;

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
		}

		&-btn {
			display: flex;
			margin-top: 10rpx 0;
			border-top: 1px solid #ccc;
			align-items: center;
			height: 140rpx;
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