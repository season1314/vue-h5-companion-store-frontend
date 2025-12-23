<!-- 员工订单详情页 -->
<template>
	<view class="user">
		<view>
			<view class="wrapper"
				style="background-color: #fff;width:96%;margin:8px 2%;padding:10px 20px;border-radius:8px;">
				<view class="item  row-between">
					<view class="titleInclude">订单信息：</view>
					<view class="conter acea-row row-middle row-right">
					</view>
				</view>
				<view class="userinfo" style="margin-top:30px">
					<view class="userinfo-title" v-if="orderinfo.status==1">
						确认是否接单
					</view>
					<view class="userinfo-title" v-else-if="orderinfo.status==3">
						<input type="text" placeholder="请输入核销码" v-model="order_code" />
					</view>
					<view class="userinfo-chosse">
						<view class="userinfo-butn" @click="refur" v-if="orderinfo.status==1 ">
							拒绝
						</view>
						<view v-if="orderinfo.status==1 ||    orderinfo.status==3" class="userinfo-butn"
							@click="confirmOrder(orderinfo)">
							确认
						</view>
					</view>
				</view>
				<view class="wrapper" style="padding:0;">
					<view class="item row-between" style="margin-top:20px;">
						<view class="titleInclude">约见地址：</view>
						<view class="conter" style="margin:20rpx 0 ;color: #000;opacity: 0.4;">{{orderinfo.address}}
						</view>
					</view>
					<view class="item  row-between" style="margin-top:20px;">
						<view class="titleInclude">订单信息：</view>
						<view class="conter acea-row row-middle row-right">
						</view>
					</view>
					<view class="item acea-row row-between">
						<view>达人路费：</view>
						<view class="conter">{{'￥'+orderinfo.trave || 0}}</view>
					</view>
					<view class="item acea-row row-between">
						<view>支付状态：</view>
						<view class="conter">{{getStatus(orderinfo)}}</view>
					</view>
					<view class="item acea-row row-between">
						<view>下单时间：</view>
						<view class="conter">{{orderinfo.create_time}}</view>
					</view>
					<view class="item acea-row row-between">
						<view>服务费：</view>
						<view class="conter">{{'￥'+orderinfo.amount}}</view>
					</view>

					<view class="item acea-row row-between">
						<view>时长：</view>
						<view class="conter">{{orderinfo.num}}</view>
					</view>

					<!-- 续时 -->
					<view v-if="orderinfo.newOrder && orderinfo.newOrder.length > 0">
						<view class="item  row-between">
							<view class="titleInclude">续时信息：</view>
							<view class="conter acea-row row-middle row-right" style="height:auto">
							</view>
						</view>
						<view style="padding:20rpx;overflow: auto;">
							<view v-for="(ite,index) in orderinfo.newOrder" :key="index">
								<view class="item acea-row row-between">
									<view>下单时间：</view>
									<view class="conter">{{ite.created_at}}</view>
								</view>
								<view class="item acea-row row-between">
									<view>服务费：</view>
									<view class="conter">{{'￥'+ite.amount}}</view>
								</view>

								<view class="item acea-row row-between"
									style="border-bottom:1px solid  #ccc;padding-bottom:20rpx">
									<view>时长：</view>
									<view class="conter">{{ite.num}}</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<view>
			<uni-popup ref="popup" style="background-color:#fff">
				<view style="margin-top: 10px;background-color:#fff;border-radius:8px;" class="popups">
					<view class="popups-title"> 
						拒绝原因
					</view>
					<view class="popups-info" style="border-radius:8px;padding:5px;">
						<textarea placeholder="请输入拒绝原因" v-model="reason" style="width:100%"/>
					</view>
					<view class="popups-btn">
						<view class="popups-btnon" @click="cancelDa">
							取消
						</view>
						<view class="popups-line"></view>
						<view class="popups-btnpa" @click="confrimDa(orderinfo)">
							确定
						</view>
					</view>
				</view>
			</uni-popup>
		</view>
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
		getWorkerOrderInfo,
		getWorkerHanleOrder
	} from "@/api/order";
	import {
		isWeixin,
		VUE_APP_RESOURCES_URL,
		parseQuery,
		getProvider,
	} from "@/utils";
	import SwitchWindow from "@/components/SwitchWindow";

	import cookie from "@/utils/store/cookie";

	const NAME = "User";
	const STATUS = [
		"未支付路费",
		"已支付",
		"未支付服务费",
		"已支付",
		"已支付",
		"已支付",
	];
	const STATUSs = [
		"",
		"未接单",
		"已接单",
	]
	export default {
		name: NAME,
		components: {
			SwitchWindow,
		},
		props: {},
		data: function() {
			return {
				workerId: 0,
				orderinfo: {},
				reason: "",
				order_code: "",
			};
		},
		computed: mapGetters(["userInfo"]),
		onLoad() {
			document.title = "查看订单";
			uni.showLoading({
				title: "加载中",
			});

			setTimeout(function() {
				uni.hideLoading();
			}, 1000);
			this.workerId = this.$yroute.query.id;
			this.getWorkerOrderInfo(this.workerId);
		},
		methods: {
			getWorkerOrderInfo(order_id) {
				getWorkerOrderInfo({
					order_id
				}).then((res) => {
					this.orderinfo = res.data;
				});
			},
			getStatus(order) {
				return STATUS[order.status];
			},
			getorderStatus(order) {
				return STATUSs[order.status];
			},
			// 拒绝
			refur() {
				this.$refs.popup.open();
			},
			cancelDa() {
				this.$refs.popup.close();
			},
			confrimDa(orderinfo) {
				let data = {
					order_id: orderinfo.id,
					option: 1,
					reason: this.reason,
				};
				this.getWorkerHanleOrder(data);
			},
			// 确定接单
			confirmOrder(orderinfo) {
				let data;
				if (orderinfo.status == 1) {
					data = {
						order_id: orderinfo.id,
						option: 0,
						order_code: this.order_code,
					};
				} else if (orderinfo.status == 3) {
					data = {
						option: 2,
						order_code: this.order_code,
					};
				}
				this.getWorkerHanleOrder(data);
			},

			getWorkerHanleOrder(data) {
				getWorkerHanleOrder(data)
					.then((res) => {
						uni.showToast({
							title: res.message,
							icon: "none",
							duration: 2000,
						});
						setTimeout(() => {
							uni.navigateTo({
								url: "/pages/user/StaffManagement/index",
							});
						}, 500);
					})
					.catch((error) => {
						uni.showToast({
							title: error.msg ||
								error.response.data.msg ||
								error.response.data.message,
							icon: "none",
							duration: 2000,
						});
					});
			},
		},

		onShow() {
			if (this.$store.getters.token) {
				//
				uni.showLoading({
					title: "加载中",
				});
				this.$store.dispatch("getUser", true);
				this.MenuUser();
				this.isWeixin = isWeixin();
			}
		},
	};
</script>

<style lang="less" scoped>
	.titleInclude {
		font-size: 16px;
		font-weight: 600;
	}

	.acea-row.row-between {
		margin: 20rpx 0;
		color: #000;
		opacity: 0.4;
	}

	textarea {
		width: 150px;
		height: 200rpx;
		margin: 0 auto;
	}

	.userinfo {
		text-align: center;

		&-title {
			font-size: 1.5rem;
		}

		&-chosse {
			display: flex;
			justify-content: center;
			margin: 20px 0;
			font-size: 10px;
		}

		&-butn {
			border: 1px solid #a70011;
			padding: 5px 15px;
			border-radius: 30rpx;
			color: #a70011;
			width: 160rpx;
		}

		&-butn:nth-child(2) {
			background-color: #fdd6d6;
			margin-left: 10px;
		}
	}

	.popups {
		width: 640rpx;
		height: 500rpx;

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
			border: 1px solid #ccc;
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