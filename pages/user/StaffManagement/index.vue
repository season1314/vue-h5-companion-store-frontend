<template>
	<view class="user">
		<mescroll-body @init="mescrollInit" @down="downCallback" @up="upCallback">
			<view style="padding-bottom:20px;">
				<view class="header  bg-color-whrite acea-row row-between-wrapper">
					<view class="picTxt acea-row row-between-wrapper">
						<view class="text">
							<view class="acea-row row-middle">
								<view class="row-middle" style="display:flex;line-height:120rpx">
									<view>
										<image style="width:120rpx;height:120rpx;border-radius:50%;margin-top:32rpx"
											:src="userInfo.users.avatar" v-if="userInfo.users.avatar" />
										<image style="width:120rpx;height:120rpx;border-radius:50%;margin-top:32rpx"
											src="@/static/logo.png" v-else />
									</view>
									<view style="margin:auto 10rpx">
										<text>{{ userInfo.users.mobile.slice(0, 3) + "****" + userInfo.users.mobile.slice(userInfo.users.mobile.length - 4, userInfo.users.mobile.length)}}</text>
									</view>
								</view>
							</view>

						</view>
					</view>
					<view style="font-size:10px">
						<switch color="#FFCC33" @change="switch1Change" :checked='isLine'
							style="transform:scale(0.7)" />
						{{isLine?'在线':'离线'}}
					</view>
				</view>
				<view class="wrapper">
					<view class="myOrder">
						<view class="title acea-row row-between-wrapper">
							<text>员工管理</text>
						</view>
						<view class="orderState acea-row row-middle"
							style="justify-content: space-around;align-items: center;height:100px;"
							v-if="userInfo.orderStatusNum !== undefined || userInfo.orderStatusNum !== null">
							<view
								style="display:flex;flex-direction:column;justify-content:center;align-items: center;">
								<image style="height:38px" mode="heightFix" src="@/static/ordeline.png" />
								<view style="font-size:14px;margin-top:10px;">在线接单</view>
							</view>
							<view @click="goIncation()"
								style="display:flex;flex-direction:column;justify-content:center;align-items: center;">
								<image style="height:38px" mode="heightFix" src="@/static/dingwei.png" />
								<view style="font-size:14px;margin-top:10px;">刷新定位</view>
							</view>
							<view @click="goPersonalData()"
								style="display:flex;flex-direction:column;justify-content:center;align-items: center;">
								<image style="height:38px" mode="heightFix" src="@/static/rezi.png" />
								<view style="font-size:14px;margin-top:10px;">修改资料</view>
							</view>
							<view @click="goOrderRecord()"
								style="display:flex;flex-direction:column;justify-content:center;align-items: center;">
								<image style="height:38px" mode="heightFix" src="@/static/record.png" />
								<text style="font-size:14px;margin-top:10px;">订单记录</text>
							</view>
						</view>
					</view>
					<view class="ordernav">
						<view class="item" :class="{ on: type === 1 }" @click="changeType(1)">
							<view>未接订单</view>
						</view>
						<view class="item" :class="{ on: type === 2 }" @click="changeType(2)">
							<view>已接订单</view>
						</view>
					</view>

					<view class="list" style="padding:0;">
						<view v-for="(order, orderListIndex) in orderList" :key="orderListIndex"
							style="background-color:#fff;padding:0 8px 10px 8px;border-radius:8px;margin-top:10px;"
							@click="goClickOrder(order)">
							<view class="item acea-row row-between-wrapper   "
								style="font-size:14px;border-bottom:1px solid #ccc;padding:20rpx 0  20rpx 0">
								<view class="acea-row row-middle" style="font-size:12px">
									订单号: {{ order.order_sn }}
								</view>
								<view class="font-color-orange">{{ getStatus(order) }}</view>
							</view>

							<view class="item acea-row row-between" style="margin-top:12px;opacity:1">
								<view>下单时间：</view>
								<view class="conter" style="color:#333;">{{ order.create_time}}</view>
							</view>
							<view class="item acea-row row-between" style="margin-top:12px;opacity:1">
								<view>地址：</view>
								<view class="conter" style="color:#333;">{{ order.address }}</view>
							</view>
							<view class="item acea-row row-between" style="margin-top:12px;opacity:1">
								<view>达人路费：</view>
								<view class="conter" style="color:#333;">{{'¥'+order.trave || 0}}</view>
							</view>
							<view class="item acea-row row-between" style="margin-top:12px;opacity:1">
								<view>服务费：</view>
								<view class="conter" style="color:#333;">{{'¥'+order.amount || 0}}</view>
							</view>
							<view class="item acea-row row-between" style="margin-top:12px;opacity:1">
								<view>时长：</view>
								<view class="conter" style="color:#333;">{{ order.num || 0}}</view>
							</view>
							<view class="item acea-row row-between" style="margin-top:12px;opacity:1">
								<view></view>
								<view style="font-size:16px;color:red">
									合计：{{'¥'+ parseFloat(order.amount + order.trave).toFixed(2) ||0}}</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</mescroll-body>
	</view>
</template>
<script>
	import {
		mapState,
		mapGetters,
		mapMutations,
		mapActions
	} from "vuex";
	import {
		getMenuUser,
	} from "@/api/user";
	import {
		getWorkerOrderList,
		getUddateWorkerStatus
	} from "@/api/order";
	import {
		getupdateWorkerLng
	} from "@/api/public";
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	// #ifdef H5
	var jWeixin = require("jweixin-module");
	//#endif
	import {
		handleGetUserInfo,
	} from "@/utils";
	import SwitchWindow from "@/components/SwitchWindow";

	import cookie from "@/utils/store/cookie";

	const NAME = "User";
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
			SwitchWindow,
		},
		props: {},
		mixins: [MescrollMixin],
		data: function() {
			return {
				type: 1,
				isLine: false, //是否上线
				MyMenus: [{
						name: "用户协议",
						pic: "/images/dfk.png",
					},
					{
						name: "实名认证",
						pic: "/images/dfk.png",
					},
					{
						name: "客服中心",
						pic: "/images/dfk.png",
					},
					{
						name: "关于我们",
						pic: "/images/dfk.png",
					},
					{
						name: "一键分享",
						pic: "/images/dfk.png",
					},
					{
						name: "注销",
						pic: "/images/dfk.png",
					},
				],
				orderList: [],
			};
		},
		computed: mapGetters(["location", "userInfo"]),
		onLoad() {
			document.title = "员工管理";
			this.isLine = this.userInfo.users.worker.work_status == 1 ? true : false;
		},
		methods: {
			...mapMutations(["updateAuthorizationPage"]),
			toLogin() {
				this.$yrouter.push("/pages/user/Login/index");
			},
			goReturnList() {
				this.$yrouter.push("/pages/order/ReturnList/index");
			},
			goPersonalData() {
				this.$yrouter.push("/pages/user/PersonalData/index");
				//   this.$yrouter.push({
				//     path: "/pages/order/MyOrder/index",
				//     query: {
				//       type,
				//     },
				//   });
			},
			switch1Change(e) {
				this.isLine = e.detail.value;
				let status = this.isLine ? 1 : 0;
				getUddateWorkerStatus({
						status,
					})
					.then((res) => {
						uni.showToast({
							title: res.message,
							icon: "none",
							duration: 2000,
						});
						handleGetUserInfo();
					})
					.catch((err) => {
						uni.showToast({
							title: err.msg || err.response.data.msg || err.response.data.message,
							icon: "none",
							duration: 2000,
						});
					});
			},
			// 点击查看
			goClickOrder(order) {
				this.$yrouter.push({
					path: "/pages/order/CheckOrder/index",
					query: {
						id: order.id,
					},
				});
			},
			goOrderRecord() {
				this.$yrouter.push("/pages/order/OrderRecord/index");
			},
			getStatus(order) {
				return STATUS[order.status];
			},
			goIncation() {
				uni.showLoading({
					title: '定位中...',
					mask: true,
				})
				jWeixin.getLocation({
					type: "wgs84",
					success: (res) => {
						getupdateWorkerLng({
								lat: res.latitude, //纬度
								lng: res.longitude,
							})
							.then((res) => {
								console.log(res)
								uni.showToast({
									title: res.message,
									icon: "none",
									duration: 2000,
								});
								uni.hideLoading()
							})
							.catch((err) => {
								uni.showToast({
									title: err.msg ||
										err.response.data.msg ||
										err.response.data.message,
									icon: "none",
									duration: 2000,
								});
								uni.hideLoading()
							});
					},
					fail: (err) => {
						console.log(err)
						uni.hideLoading()
					},
				});
			},
			upCallback(page) {
				let pageNum = page.num; // 页码, 默认从1开始
				let pageSize = page.size; // 页长, 默认每页10条
				let data = {
					status: this.type,
					page: pageNum,
					date: 0,
					pSize: pageSize,
				}
				getWorkerOrderList(data).then((res) => {
					let curPageData = res.list;
					let totalSize = res.total;
					let curPageLen = curPageData.length;
					if (page.num == 1) this.orderList = [];
					this.orderList = this.orderList.concat(res.list);
					this.mescroll.endBySize(curPageLen, totalSize);
				});
			},
			changeType(type) {
				this.type = type;
				this.mescroll.resetUpScroll();
				this.mescroll.scrollTo(0, 300)
			},
			getUserInfo(data) {
				if (data.detail.errMsg == "getUserInfo:fail auth deny") {
					uni.showToast({
						title: "取消授权",
						icon: "none",
						duration: 2000,
					});
					return;
				}
			},
			changeswitch(data) {
				this.switchActive = data;
			},
			// 获取用户信息
			MenuUser() {
				getMenuUser()
					.then((res) => {
						uni.hideLoading();
						//   this.MyMenus = res.data.routine_my_menus
					})
					.catch((error) => {
						uni.hideLoading();
						console.log(error);
					});
			},
		},
	};
</script>

<style lang="less" scoped>
	.user .header .picTxt .text {
		width: 100px;
	}

	.user .nav .item.on {
		font-weight: bold;
		border-bottom: 2px solid #eb3729;
	}

	.user .wrapper .nav {
		height: 80rpx;
		background-color: #eeeeee;
	}

	.acea-row.row-between {
		margin: 10px 0;
		color: #000;
		opacity: 0.4;
	}

	.user .wrapper .item~.item {
		font-size: 14px;
	}

	.getUserBaseData {
		.userDataBtn {
			width: 80%;
			height: 80rpx;
			background: linear-gradient(to right, #f35447 0%, #ff8e3c 100%);
			background: -moz-linear-gradient(to right, #f35447 0%, #ff8e3c 100%);
			border-radius: 40rpx;
			font-size: 30rpx;
			font-family: PingFang SC;
			font-weight: 500;
			color: rgba(255, 255, 255, 1);
		}
	}

	.footer-line-height {
		height: 1 * 100rpx;
	}

	.order-status-num {
		min-width: 0.33 * 100rpx;
		background-color: #fff;
		color: #eb3729;
		border-radius: 15px;
		position: absolute;
		right: -0.14 * 100rpx;
		top: -0.15 * 100rpx;
		font-size: 0.2 * 100rpx;
		padding: 0 0.08 * 100rpx;
		border: 1px solid #eb3729;
	}

	.pictrue {
		position: relative;
	}

	.switch-h5 {
		margin-left: 0.2 * 100rpx;
	}

	.binding {
		margin-top: 0.1 * 100rpx;
		display: inline-block;
		padding: 0.05 * 100rpx 0.2 * 100rpx;
		background-color: #ca1f10;
		border-radius: 50px;
		font-size: 0.22 * 100rpx;
		line-height: 1.5;
		border: 1px solid #e8695e;
		color: #ffffff;
	}

	.by {
		text-align: center;
		padding: 30rpx 0;
	}

	.by-text {
		text-align: center;
		font-size: 24rpx;
	}

	.seebutn {
		width: 160rpx;
		height: 60rpx;
		text-align: center;
		line-height: 60rpx;
		border-radius: 10px;
		color: #a70011;
		margin: 20rpx 0;
	}

	.ordernav {
		display: flex;
		justify-content: space-around;
		color: #696969;
		font-size: 14px;
		height: 40px;
		line-height: 40px;
		margin-top: 10px;

		.on {
			color: #000;
			font-size: 16px;
			border-bottom: 3px solid #ed7670;
		}
	}

	.list {
		//background-color: #fff;
		border-radius: 5px;
		margin-top: 7px;
		padding: 34rpx 32rpx;
	}
</style>