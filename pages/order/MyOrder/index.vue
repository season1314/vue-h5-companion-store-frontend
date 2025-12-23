<!-- 订单列表 -->
<template>
	<view class="my-order" ref="container">
		<view class="header bg-color-pink" style="position:fixed;top:0;left:0;width:100%;z-index:999">
			<view class="picTxt acea-row row-between-wrapper"
				style="height:70px;justify-content:flex-start;align-items:flex-start;">
				<view class="text" style="margin-top:10px;margin-left:10px;">
					<picker mode="date" :value="date" :start="startDate" fields='month' :end="endDate"
						@change="bindDateChange">
						<view class="uni-input"
							style="color:#5C0400;display:flex;justify-content: center;align-items: center;">
							<text>{{date}}</text>
							<image style="width:12px;margin-left:5px" mode="widthFix" src="@/static/arrow.png" />
						</view>
					</picker>
				</view>
			</view>
			<view class="nav acea-row row-around" style="background-color:#FDD6D6;height:0">
				<view class="item" :class="{ on: type === 0 }" @click="changeType(0)">
					<view>全部</view>
				</view>
				<view class="item" :class="{ on: type === 1 }" @click="changeType(1)">
					<view>待支付</view>

				</view>
				<view class="item" :class="{ on: type ===2 }" @click="changeType(2)">
					<view>待核销</view>

				</view>
				<view class="item" :class="{ on: type === 3 }" @click="changeType(3)">
					<view>进行中</view>

				</view>
				<view class="item" :class="{ on: type === 4 }" @click="changeType(4)">
					<view>已完成</view>
				</view>
			</view>
		</view>
		<mescroll-body @init="mescrollInit" @down="downCallback" @up="upCallback" :top="196">
			<view class="list" style="display: flex;flex-direction: column;align-items: center">
				<view class="item" style="width:96%" v-for="(order, orderListIndex) in orderList" :key="orderListIndex">
					<view class="title acea-row row-between-wrapper">
						<view class="acea-row row-middle" style="font-size:12px">
							订单号: {{ order.order_sn }}
						</view>
						<view class="font-color-red">{{ getStatus(order) }}</view>
					</view>
					<view @click="goOrderDetails(order)">
						<view class="item-info acea-row row-between row-top" style="justify-content: flex-start;">
							<view class="pictrue">
								<image :src="order.worker.avatar" v-if="order.worker.avatar" />
								<image v-else src="@/static/logo.png"></image>
							</view>
							<view class="text  row-between" style="margin-left:10px;width:260px;height:66px;display:flex;flex-direction:column;justify-content:space-around;">
								<view class="name line2">{{ order.worker.nick_name }}</view>
								<view style="font-size:12px">{{ order.worker.sex}} {{order.worker.stature}} {{order.worker.weight}}</view>
								<view style="font-size:12px">地址:{{ order.address }}</view>
							</view>
						</view>
					</view>
					<view class="totalPrice">
						合计:
						<text class="money font-color-red">￥{{ order.amount }}</text>
					</view>
					<view class="bunt" style="margin-left:16px;">
						<view style="font-size:12px">
							{{order.create_time}}
						</view>
						<view style="display:flex;">
						<template>
							<view v-if="order.status==0 ||   order.status==5 " class="bnt btnone"
								@click="goDelOrder(order)">删除订单</view>
						</template>
						<template>
							<view v-if="order.status==0 ||   order.status==2 " class="bnt bg-color-pink  btnt"
								@click="goOrderDetails(order)">马上支付</view>
						</template>

						<template v-if="  order.status==5 ">
							<view class="bnt bg-color-pink  btnt" @click="goOrderDetails(order)">提交评价</view>
						</template>
						<template v-if="order.status==3 ">
							<view class="bnt bg-color-pink  btnt" @click="goOrderDetails(order)">马上核销</view>
						</template>
						</view>
					</view>
				</view>
			</view>

		</mescroll-body>
		<Payment v-model="pay" :types="payType" @checked="toPay" :balance="orderInfo.money"></Payment>
	</view>
</template>
<script>
	import {
		getOrderList,
		getUserHanleOrder,
		getPayData
	} from "@/api/order";
	import {
		payOrderHandle
	} from "@/libs/order";
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import Payment from "@/components/Payment";
	import DataFormat from "@/components/DataFormat";
	import {
		mapGetters
	} from "vuex";
	import {
		isWeixin,
		dataFormat
	} from "@/utils";

	const STATUS = [
		"待付路费",
		"等待接单",
		"待付服务费",
		"待核销",
		"进行中",
		"已完成",
	];

	const NAME = "MyOrder";

	export default {
		name: NAME,
		mixins: [MescrollMixin], // 使用mixin
		data() {
			const currentDate = this.getDate({
				format: true,
			});
			return {
				date: currentDate,
				offlinePayStatus: 2,
				orderData: {},
				type: 0,
				page: 1,
				pSize: 10,
				status: 0,
				loaded: false,
				loading: false,
				orderList: [],
				pay: false,
				order_id: "",
				order_type: "",
				payType: ["yue", "weixin"],
				from: this.$deviceType,
				orderInfo: {}, //订单支付数据
				LoadShow: true
			};
		},
		components: {
			Payment,
			DataFormat,
		},
		computed: {
			...mapGetters(["userInfo"]),
			startDate() {
				return this.getDate("start");
			},
			endDate() {
				return this.getDate("end");
			},
		},
		onLoad: function() {
			document.title = "我的订单"
			this.type = Number(this.$yroute.query.type) || 0;
			this.status = Number(this.$yroute.query.type) || 0;
		},
		methods: {
			// 订单支付数据
			getPayData(order) {
				getPayData({
					order_id: order.id,
					order_type: order.order_type,
				}).then((res) => {
					this.orderInfo = res;
				});
			},
			//   删除订单
			goDelOrder(order) {
				uni.showLoading({
					mask:true,
					title:"删除中..."
				})
				getUserHanleOrder({
						order_id: order.id,
						option: 0,
					})
					.then((res) => {
						uni.showToast({
							title: res.message,
							icon: "none",
							duration: 2000,
						});
						this.mescroll.resetUpScroll();
						this.mescroll.scrollTo( 0, 300)
					})
					.catch((err) => {
						uni.showToast({
							title: err.msg,
							icon: "none",
							duration: 2000,
						});
					});
			},
			//选择器方法
			bindPickerChange: function(e) {
				console.log("picker发送选择改变，携带值为", e.detail.value);
				this.index = e.detail.value;
			},
			//时间改变
			bindDateChange(e) {
				this.date = e.detail.value;
				this.mescroll.resetUpScroll();
				this.mescroll.scrollTo( 0, 300)
			},
			//
			// bindTimeChange: function(e) {
			// 	this.time = e.detail.value;
			// },
			//时间格式化
			getDate(type) {
				const date = new Date();
				let year = date.getFullYear();
				let month = date.getMonth() + 1;

				if (type === "start") {
					year = year - 60;
				} else if (type === "end") {
					year = year + 2;
				}
				month = month > 9 ? month : "0" + month;

				return `${year}-${month}`;
			},
			//进入详情
			goOrderDetails(order) {
				console.log(order, "rrrr")
				// return
				//   if (order.status == 0 || order.status == 2) {
				//     this.pay = true;
				//     this.order_id = order.id;
				//     this.order_type = order.order_type;
				//     this.getPayData(order);
				//   } else 
				if (order.status == 5) {
					this.$yrouter.push({
						path: "/pages/user/evaluate/index",
						query: {
							id: order.id,
							worker_id: order.w_id
						},
					});
				} else {
					this.$yrouter.push({
						path: "/pages/order/OrderDetails/index",
						query: {
							id: order.id
						},
					});
				}
			},
			//支付页面
			async toPay(type) {
				let data;
				if (type == "yue") {
					data = {
						order_id: this.order_id,
						order_type: this.order_type,
						money: this.orderInfo.data.amount || 0, //余额支付金额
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

				await payOrderHandle(data, this.order_id);
			},
			//类型改变
			changeType(type) {
				this.type = type;
				this.status = type
				this.mescroll.resetUpScroll();
				this.mescroll.scrollTo( 0, 300)
			},

			getStatus(order) {
				return STATUS[order.status];
			},
			upCallback(page) {
				let pageNum = page.num; // 页码, 默认从1开始
				let pageSize = page.size; // 页长, 默认每页10条
				let data = {
					status: this.status,
					page: pageNum,
					date: this.date,
					pSize: pageSize,
				}
				getOrderList(data).then((res) => {
					let curPageData = res.list;
					let totalSize = res.total;
					let curPageLen = curPageData.length;
					if (page.num == 1) this.orderList = [];
					this.orderList = this.orderList.concat(res.list);
					this.mescroll.endBySize(curPageLen, totalSize);
				});

			}
		},
	};
</script>

<style scoped lang="less">
	.noCart {
		margin-top: 0.17 * 100rpx;
		padding-top: 0.1 * 100rpx;
	}

	.noCart .pictrue {
		width: 4 * 100rpx;
		height: 3 * 100rpx;
		overflow: hidden;
		margin: 0.7 * 100rpx auto 0.5 * 100rpx auto;
	}

	.noCart .pictrue image {
		width: 4 * 100rpx;
		height: 3 * 100rpx;
	}

	.bunt {
		display: flex;
		justify-content: space-between;
	    height:50px;
		align-items: center;
		
	}

	.btnone {
		border: 1px solid #a70011;
	}

	.bnt {
		width: 160rpx;
		height: 60rpx;
		color: #a70011;
		border-radius: 50rpx;
		text-align: center;
		line-height: 60rpx;
		margin: 0 10rpx;
		font-size: 12px;
	}

	.btnt {
		background-color: #fdd6d6;
	}

	.titleem {
		font-size: 12px;
		border-bottom: 1px solid #ccc;
		padding: 10rpx 0;
	}
</style>