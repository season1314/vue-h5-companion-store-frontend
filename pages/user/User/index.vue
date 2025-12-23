<template>
	<view class="user">
		<view class="eeeeeee" :style="'height:' + windowsHeight + 'px'" v-show="sheShow">
			<image src="@/static/2.png" style="width:95px" mode="widthFix"></image>
			<image src="@/static/1.png" style="width:183px;margin-top:20px;margin-right:10px" mode="widthFix"></image>
			<image src="@/static/3.png" style="width:137px;margin-top:20px;margin-right:10px;" mode="widthFix"
				@click="sheShow = false"></image>
		</view>
		<view>
			<view class="header  acea-row row-between-wrapper" style="background-color:#fff;">
				<view class="picTxt acea-row row-between-wrapper" v-if="userInfo.users">
					<view class="pictrue" v-if="userInfo.users" @tap="chooseImageAvar"> <!-- @tap="chooseImageAvar" -->
						<image :src="userInfo.users.avatar" v-if="userInfo.users.avatar" />
						<image v-else src="@/static/logo.png">
						</image>
						<image style="width:16px;height:16px;position:absolute;bottom:0;left:50px;"
							src="@/static/edit.png" />
					</view>
					<view class="pictrue" v-else @click="login">
						<image :src="userInfo.users.avatar?'@/static/logo.png':userInfo.users.avatar"
							v-if="userInfo.users" />
					</view>
					<view class="text">
						<view class="acea-row row-middle">
							<view class="name line1">
								{{userInfo.users && userInfo.users.is_worker && userInfo.users.is_worker==1?userInfo.users.nick_name:userInfo.users.mobile}}
							</view>
						</view>
					</view>
				</view>
				<view class="applyorder" @click="goApply()" v-if=" userInfo.users && userInfo.users.is_worker==0">

					<image mode="widthFix" style="width:89px" src="@/static/applyorder.png" />

				</view>
				<view class="iconfont applyorder" @click="goPersonalData" style="font-size:10px"
					v-else-if=" userInfo.users && userInfo.users.is_worker && userInfo.users.is_worker==1">

					<image mode="widthFix" style="width:89px" src="@/static/worker.png" />

				</view>

			</view>
			<view class="wrapper" style="margin-top:7px">
				<view class="nav acea-row row-middle  row-between-wrapper">
					<view @click="goUserAccount()" class="itemnum">

						<text style="padding-left: 10px;">我的余额</text>
						<text class="num">{{ "￥"+userInfo.users.money || 0 }}</text>
					</view>
					<view class="applyorders" @click="goTop" style="margin-right:12px;">
						<image style="height:42px" mode="heightFix" src="@/static/moneytop.png" />
						<!-- <text>{{ userInfo.vipName }}</text> -->
					</view>
				</view>
				<view class="myOrder">
					<view class="title acea-row row-between-wrapper">
						<text>我的订单</text>
						<text @click="goMyOrder()" class="allOrder">
							<text>查看全部</text>
						</text>
					</view>
					<view class="orderState acea-row row-middle"
						v-if="userInfo.orderStatusNum !== undefined || userInfo.orderStatusNum !== null">
						<view @click="goMyOrder(1)" class="item"
							style="height:60px;display: flex;flex-direction:column;justify-items: center;align-items:center;">
							<image style="height:38px;width:38px" src="@/static/userpay.png" />
							<!-- <text class="order-status-num">111</text> -->
							<view style="margin-top:8px">待支付</view>
						</view>
						<view @click="goMyOrder(2)" class="item"
							style="height:60px;display: flex;flex-direction:column;justify-items: center;align-items:center;">
							<image style="height:38px;width:38px" src="@/static/userH.png" />
							<!-- <text class="order-status-num">0</text> -->
							<view style="margin-top:8px">待核销</view>
						</view>
						<view @click="goMyOrder(3)" class="item"
							style="height:60px;display: flex;flex-direction:column;justify-items: center;align-items:center;">
							<image style="height:38px;width:38px" src="@/static/userJ.png" />
							<!-- <text class="order-status-num">0</text> -->
							<text style="margin-top:8px">进行中</text>
						</view>
						<view @click="goMyOrder(4)" class="item"
							style="height:60px;display: flex;flex-direction:column;justify-items: center;align-items:center;">
							<image style="height:38px;width:38px" src="@/static/userW.png" />
							<!-- <text class="order-status-num">00</text> -->
							<text style="margin-top:8px">已完成</text>
						</view>
						<!-- <view @click="goReturnList()" class="item">
              <view class="pictrue">
                <image :src="`${$VUE_APP_RESOURCES_URL}/images/sh.png`" />
                <text class="order-status-num" v-if="userInfo.orderStatusNum.refundCount > 0">{{ userInfo.orderStatusNum.refundCount }}</text>
              </view>
              <text>售后/退款</text>
            </view> -->
					</view>
				</view>
				<view class="myService">
					<view class="serviceList acea-row row-middle">
						<template v-for="(item, MyMenusIndex) in MyMenus">
							<view class="item" :key="MyMenusIndex" @click="goPages(MyMenusIndex)" v-show="item.IsShow">
								<!-- <view class="pictrue">
                  <image :src="`${$VUE_APP_RESOURCES_URL}`+item.pic" />
                </view> -->
								<view class="cell">{{ item.name }}</view>
								<text class="iconfont icon-jiantou"></text>
							</view>
						</template>
					</view>
				</view>
			</view>
			<!-- 导航栏预留位-->
			<view style="width:100%;height:80px"></view>
			<Footer :tabtarIndex="2"></Footer>
			<view class="by">
				<view>
					<!-- <text class="by-text">www.yixiang.co提供技术支持</text> -->
				</view>
			</view>
			<!-- <SwitchWindow
        v-on:changeswitch="changeswitch"
        :switchActive="switchActive"
        :login_type="userInfo.login_type"
      ></SwitchWindow>-->
		</view>
		<!-- <Authorization v-else /> -->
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
		shareAppMessage
	} from "@/mixins/mixin.js";
	import {
		getupdateWorkerLng
	} from "@/api/public";
	import SwitchWindow from "@/components/SwitchWindow";
	import Footer from "@/components/Footer.vue";
	import {
		getWxSign
	} from "@/api/public";
	var jWeixin = require("jweixin-module");
	import {
		handleGetUserInfo,
		chooseImageeople
	} from "@/utils";
	import {
		changeHead
	} from "@/api/user.js"
	const NAME = "User";

	export default {
		name: NAME,
		components: {
			SwitchWindow,
			Footer,
		},
		props: {},
		data: function() {
			return {
				MyMenus: [{
						name: "用户协议",
						pic: "/images/dfk.png",
						path: "/pages/user/agreeMent/index",
						type: 1,
						IsShow: true,
					},
					{
						name: "实名认证",
						pic: "/images/dfk.png",
						path: "/pages/user/BindingPhone/index",
						IsShow: true,
					},
					{
						name: "客服中心",
						pic: "/images/dfk.png",
						IsShow: true,
					},
					{
						name: "关于我们",
						pic: "/images/dfk.png",
						path: "/pages/user/agreeMent/index",
						type: 4,
						IsShow: true,
					},
					{
						name: "一键分享",
						pic: "/images/dfk.png",
					},
					{
						name: "切换用户",
						pic: "/images/dfk.png",
						path: "/pages/user/Login/index",
						IsShow: true,
					},
				],
				switchActive: false,
				isWeixin: false,
				content: "",
				sheShow: false,
				windowsHeight: uni.getSystemInfoSync().windowHeight
			};
		},
		computed: mapGetters(["userInfo"]),
		onLoad() {
			document.title = "我的";
			this.sheShow = false;
			handleGetUserInfo();
			if (
				this.userInfo === undefined ||
				(this.userInfo && !this.userInfo.users)
			) {
				handleGetUserInfo();
				this.$store.dispatch("userInfo", true);
			}
			if (this.userInfo.users.is_worker && this.userInfo.users.is_worker == 1) {
				this.MyMenus[4].IsShow = true;
			}
		},
		onShow() {
			this.getWxSign()
		},
		methods: {
			...mapMutations(["updateAuthorizationPage"]),
			login() {
				uni.navigateTo({
					url: "/pages/user/Login/index",
				});
			},
			// 充值
			goTop() {
				this.$yrouter.push({
					path: "/pages/user/topUp/index",
					query: {
						balance: this.userInfo.users.money,
					},
				});
			},
			toLogin() {
				this.$yrouter.push("/pages/user/Login/index");
			},
			goReturnList() {
				this.$yrouter.push("/pages/order/ReturnList/index");
			},
			goMyOrder(type) {
				this.$yrouter.push({
					path: "/pages/order/MyOrder/index",
					query: {
						type,
					},
				});
			},

			// 申请接单
			goApply() {
				this.$yrouter.push("/pages/user/applyOrder/index");
			},
			goPersonalData() {
				console.log(this.userInfo)
				if (this.userInfo.users.worker.status == 0) {
					uni.showToast({
						title: '请耐心等待审核',
						mask: true,
						icon: 'none',
						duration: 2000,
					})
					return
				}
				if (this.userInfo.users.worker.status == 1) {
					this.$yrouter.push("/pages/user/StaffManagement/index");
					return
				}
				if (this.userInfo.users.worker.status == 2) {
					uni.showToast({
						title: '员工身份被禁用',
						mask: true,
						icon: 'none',
						duration: 2000,
					})
					return
				}
			},

			changeswitch(data) {
				this.switchActive = data;
			},

			goPages(index) {
				let that = this;
				if (index == 5) {
					uni.showModal({
						content: "确认切换用户?",
						success(res) {
							if (res.confirm) {
								that.$yrouter.push("/pages/user/Login/index");
								uni.removeStorageSync('storage_key')
								//   that.$yrouter.push("/pages/user/StaffManagement/index");
							}
						},
					});
					return;
				}
				if (index == 4) {
					this.sheShow = true
					return;
				}
				if (index == 2) {
					//拨打电话

					uni.makePhoneCall({
						phoneNumber: "18171205912",
						fail() {
							console.log("取消拨打");
						},
					});
					return;
				}
				if (index == 1) {
					this.$yrouter.push({
						path: this.MyMenus[index].path,
					});
					return;
				}

				if (this.MyMenus[index].type != undefined) {
					this.$yrouter.push({
						path: this.MyMenus[index].path,
						query: {
							type: this.MyMenus[index].type
						},
					});
				}
			},
			async getWxSign() {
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
								that.$util.setPosition([res.longitude, res.latitude])
								getupdateWorkerLng({
										lat: res.latitude, //纬度
										lng: res.longitude,
									})
									.then((res) => {
										console.log(res)
									})
									.catch((err) => {
									     console.log(err)
									});
							},
							fail: function(err) {
								console.log(err)
								return
							},
						});

					});
				}
			},
			goPages2() {
				this.$yrouter.push({
					path: "/pages/shop/GoodsList/index",
					query: {
						// id: 0,
						title: "积分商城",
						isIntegral: true,
					},
				});
			},
			chooseImageAvar() {
				chooseImageeople((res) => {
					uni.showLoading({
						mask:true,
						title:'提交中...'
						
					})
					let img = res;
					let data = {
						"nick_name": "",
						"avatar": img
					}
					changeHead(data).then(res =>{
						if(res.code == 0){
							uni.showToast({
								duration:2000,
								icon:'none',
								mask:true,
								title:'修改成功'
							})
							handleGetUserInfo();
						}else{
							uni.showToast({
								duration:2000,
								icon:'none',
								mask:true,
								title:res.message
							})
						}
					})
				});
			}
		},
		watch: {},
		onHide() {
			console.log("离开用户中心");
			this.updateAuthorizationPage(false);
		},
	};
</script>

<style lang="less" scoped>
	.user .header .picTxt .text {
		//   width: 380rpx;
	}

	.applyorder {
		image {
			width: 180rpx;
			height: 58rpx;
		}
	}

	.applyorders {
		image {
			width: 220rpx;
			height: 80rpx;
		}
	}

	.num {
		color: #000;
		font-weight: 800;
		font-size: 18px;
		margin-left: 20rpx;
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

	.eeeeeee {
		position: fixed;
		width: 100%;
		background-color: rgba(9, 9, 9, 0.8);
		z-index: 999;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
	}
</style>