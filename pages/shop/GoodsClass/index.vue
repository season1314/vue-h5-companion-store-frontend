<template>
	<view>
		<view class="status_bar">
			<view class="top_view"></view>
		</view>
		<!-- <ComShareInfo /> -->
		<view class="my-order" ref="container">
			<view class="header bg-color-pink">
				<view class="picTxt acea-row row-between-wrapper">
					<view class="text" style="display:flex;align-items:center;">
						<image src="@/static/point.png" style="width:30rpx;height:30rpx" />
						<view class="uni-input" style="color:#5C0400;margin:0 10rpx">武汉市</view>
					</view>
				</view>
			</view>
			<view style="width:96%;margin-left:2%;border-radius: 8px 8px 8px 8px;">
				<view class="nav acea-row row-around">
					<view class="item" v-for="(iten,inde) in  WorkerTagList" :class="{ on: type === inde }" :key="inde"
						@click="changeType(iten,inde)">
						<view>{{iten.name}}</view>
					</view>
				</view>
			</view>
			<mescroll-body @init="mescrollInit" @down="downCallback" @up="upCallback" :down="downOption">
				<!-- 轮播图 -->
				<view class="list">
					<view style="width:100%;height:20px;background-color:#fff;"></view>
					<view class="lervor-card-page">
						<swiper circular class="card-swiper" previous-margin="150rpx" next-margin="150rpx"
							@change="changeCard">

							<swiper-item v-for="(item, index) in cardList" :key="index">
								<view
									:class="['card-item', currentCardIndex === index ? 'card-item-current' : 'card-item-default']">
									<view @click="clickImg(item)">
										<image class="card-bg" :src="item.img" mode="aspectFill"
											:style="currentCardIndex === index?'filter: blur(0px)':'filter: blur(3px)'">
										</image>
									</view>
									<view class="info-swiper" v-if="currentCardIndex === index">
										<view class="info-info">
											<view class="info-name">
												<text>
													{{item.nick_name}}
												</text>
												<image src="@/static/dashang.png" mode="heightFix" style="height:20px"
													@click="goReward(item)" lazy-load />
											</view>
											<!-- 		<view class="info-distance">
<!-- 
												<image src="@/static/price.png" style="width:18px;height:18px" />

												<text>
													{{item.price}} / 小时
												</text>
											</view> -->
											<view class="info-distance">
												<image src="@/static/gril.png" style="width:15px;height:15px" />
												<text>
													{{item.age}} / {{item.weight}} / {{item.stature}}
												</text>
											</view>

											<view class="info-discussion">
												<text @click='goDiscussion(item)'>评论</text>
												<text class="info-konw" @click="goMent(3)">
													下单须知
												</text>
												<view class="info-see" @click="goSee(item)">
													立即见面
												</view>
											</view>
										</view>
									</view>
								</view>
							</swiper-item>
						</swiper>
					</view>
				</view>
				<!-- 腰部栏 -->
				<view style="width:100%;border-radius: 8px 8px 8px 8px;height:10px;background-color: #fff;" />
				<view class="banner">
					<image src="@/static/ahead.png" style="width:100%;height:170rpx" />
					<view class="banner-info">
						附近有<text>{{cardLists.length}}</text>个达人可以提前预约
					</view>
				</view>
				<!-- 底部数据栏 -->
				<view class="lists">
					<view class="lists-info" v-for="(ite,ine) in cardLists" :key="ine">
						<view style="position:absolute;z-index:2;right:8px;top:5px">
							<template v-if="ite.work_status == 2">
								<text
									style="color:#ffd700;background-color:rgba(0, 0, 0, 0.45);padding:1px 10px;border-radius:180px;font-size:14px">忙碌</text>
							</template>
							<template v-else="ite.work_status">
								<text
									style="color:#b9b9b9;background-color:rgba(0, 0, 0, 0.45);padding:1px 10px;border-radius:180px;font-size:14px">离线</text>
							</template>
						</view>
						<view @click="clickImg(ite)">
							<image class="lists-image" :src="ite.img" mode="aspectFill" lazy-load></image>
						</view>
						<view class="lists-swiper">
							<view class="lists-inlist" style="color:#fff">
								<view class="lists-name" style="align-items: center;">
									<text>
										{{ite.nick_name}}
									</text>
								</view>
								<view class="lists-distance" style="padding:0rpx 0 10rpx 0">
									<text style="font-size:12px;color:#fff">
										{{ite.age}} / {{ite.weight}} / {{ite.stature}}
									</text>
									<!-- 	<image src="@/static/map.png" style="width:20rpx;height:20rpx" /> -->
									<!-- <text style="color:#ebe597">
										距离您{{ite.juli}}
									</text> -->
								</view>
								<view class="lists-discussion">
									<view class="lists-reward" @click="goReward(ite)">
										打赏
									</view>
									<view class="lists-see" @click="goAppointment(ite)" style="z-index:1">
										预约
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</mescroll-body>
			<ProductWindow ref="pw" :attr="attr" :name='cityname'></ProductWindow>
			<Aadrsss :attr="attr"></Aadrsss>
			<Payment v-model="pay" :types="payType" @checked="toPay" :balance="orderInfoData.money  || 0"></Payment>
			<view>
				<uni-popup ref="popup" style="background-color:#fff;z-index:999">
					<view style="margin-top: 10px;background-color:#fff" class="popups">
						<view class="popups-title">
							打赏
						</view>
						<view class="popups-info">
							<input placeholder="请输入打赏金额" v-model="amount" />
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
		</view>
		<view style="width:100%;height:80px"></view>
		<Footer :tabtarIndex="1"></Footer>

	</view>
</template>
<script>
	import {
		getPayData,
		getRewardWorker,
		getWorkerList,
		getWorkerTagList,
	} from "@/api/order";
	import {
		getAgreement
	} from "@/api/user";
	// #ifdef H5
	var jWeixin = require("jweixin-module");
	//#endif
	import Payment from "@/components/Payment";
	import Footer from "@/components/Footer.vue";
	import {
		isWeixin
	} from "@/utils";
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import ProductWindow from "@/components/ProductWindow";
	import Aadrsss from "@/components/aadrsss.vue";
	import ComShareInfo from "@/components/ComShareInfo.vue";
	import {
		payOrderHandle
	} from "@/libs/order";
	import {
		getWxSign,
	} from "@/api/public";
	import {
		mapActions,
		mapGetters
	} from "vuex";
	const NAME = "MyOrder";
	export default {
		name: NAME,
		mixins: [MescrollMixin], // 使用mixin
		data() {
			const self = this;
			return {
				downOption: {
					isLock: true
				},
				swiperOptions: {
					direction: "vertical",
					autoHeight: true,
					mousewheel: false, //可鼠标滑动切换
					threshold: 50, //拖动的临界值
					touchAngle: 10, //允许触发拖动的角度值
					pagination: {
						el: ".swiper-pagination",
						clickable: true,
					},
				},
				cityname: "",
				city_id: "",
				indexx: 0,
				cardList: [], //轮播图
				cardLists: [], //列表
				WorkerTagList: [], //身份
				attr: {
					cartAttr: false,
					cartstar: false,
					workerInfo: {}, //
					productSelect: {}, //评论信息
				},
				rewordTag: {},
				amount: "", //打赏金额
				orderData: {},
				currentCardIndex: 0,
				type: 0,
				total: 0,
				page: 1,
				tag_id: 2,
				loaded: false,
				loading: false,
				orderList: [],
				pay: false,
				payType: ["yue", "weixin"],
				order_type: "",
				orderInfoData: {}, //订单支付数据
				LoadShow: true,
				city_id: 420100,
				stop: false,
			};
		},
		components: {
			ProductWindow,
			Aadrsss,
			ComShareInfo,
			Payment,
			Footer,
		},
		computed: mapGetters(["userInfo"]),
		onLoad(options) {
			document.title = "77导玩";
			// 员工价格标签
			getWorkerTagList().then((res) => {
				this.tag_id = res.list[0].id
				console.log(this.tag_id)
				this.WorkerTagList = res.list;
				this.attr.workerInfo.price = this.WorkerTagList[1].price;
			});
		},
		methods: {
			//预览图片
			clickImg(item) {
				wx.previewImage({
					urls: item.imgs, //需要预览的图片http链接列表，多张的时候，url直接写在后面就行了
					current: "", // 当前显示图片的http链接，默认是第一个
					success: function(res) {},
					fail: function(res) {},
					complete: function(res) {},
				});
			},
			//主信息栏
			upCallback(page) {
				console.log(this.tag_id)
				let pageNum = page.num; // 页码, 默认从1开始
				let pageSize = page.size; // 页长, 默认每页10条
				let data = {
					tag_id: this.tag_id,
					city_id: this.city_id,
					// lat: this.$util.position[1], //纬度
					// lng: this.$util.position[0], //经度
					page: pageNum,
					pSize: pageSize,
					work_status: 1,
				}
				if (pageNum == 1) {
					this.getWorkerList()
				}
				getWorkerList(data).then((res) => {
					let curPageData = res.list;
					let totalSize = res.total;
					let curPageLen = curPageData.length;
					if (page.num == 1) this.cardLists = [];
					this.cardLists = this.cardLists.concat(res.list);
					this.mescroll.endBySize(curPageLen, totalSize);
				});
			},
			// 订单支付数据
			getPayData(order) {
				getPayData({
					order_id: order.order_id,
					order_type: order.order_type,
				}).then((res) => {
					this.orderInfoData = res;
				});
			},

			// 预约
			goAppointment(ite) {
				let getToken = uni.getStorageSync("storage_key");
				let that = this
				if (getToken == undefined || getToken === "") {
					uni.showModal({
						content: "暂未登录,是否选择登录?",
						success(res) {
							if (res.confirm) {
								that.$yrouter.push("/pages/user/Login/index");
							}
						},
					});
					return;
				}
				if (this.attr.cartAttr == true) {
					this.attr.cartAttr = false
				}
				uni.showModal({
					title: "提示",
					// 提示文字
					content: "达人忙碌中，只能下预约单预约成功后，由客服帮您联系达人",
					// 取消按钮的文字自定义
					cancelText: "取消",
					// 确认按钮的文字自定义
					confirmText: "仍要选择",

					confirmColor: "#A70011",
					//取消字体的颜色
					cancelColor: "#000000",
					success: function(res) {
						if (res.confirm) {
							that.attr.cartAttr = true;
							that.attr.workerInfo = ite;
							that.$refs.pw.getCalcTrave()
							// 执行确认后的操作
						} else {
							// 执行取消后的操作
						}
					},
				});
			},
			// 协议内容
			goMent(type) {
				this.$yrouter.push({
					path: "/pages/user/agreeMent/index",
					query: {
						type
					},
				});
			},
			//   打赏
			goReward(item) {
				let getToken = uni.getStorageSync("storage_key");
				if (getToken == undefined || getToken === "") {
					uni.showModal({
						content: "暂未登录,是否选择登录?",
						success(res) {
							if (res.confirm) {
								this.$yrouter.push("/pages/user/Login/index");
							}
						},
					});
					return;
				}
				this.rewordTag = item
				this.$refs.popup.open();
			},
			// 取消打赏
			cancelDa() {
				this.$refs.popup.close();
				this.amount = ""
			},
			confrimDa() {
				if (this.amount == "") {
					uni.showToast({
						title: "金额不可为空",
						icon: "none",
						duration: 2000,
					});
					return;
				}
				getRewardWorker({
						amount: this.amount,
						w_id: this.rewordTag.id || "",
					})
					.then((res) => {
						console.log(res)
						this.order_id = res.order_id;
						this.order_type = res.order_type;
						this.getPayData(res);
						uni.showToast({
							title: res.message,
							icon: "none",
							duration: 2000,
						});
						this.pay = true;
						this.$refs.popup.close();
					})
					.catch((err) => {
						uni.showToast({
							title: err.data.message,
							icon: "none",
							duration: 2000,
						});
					});
			},
			// 立即见面
			goSee(item) {
				let getToken = uni.getStorageSync("storage_key");
				let that = this
				if (getToken == undefined || getToken === "") {
					uni.showModal({
						content: "暂未登录,是否选择登录?",
						success(res) {
							if (res.confirm) {
								that.$yrouter.push("/pages/user/Login/index");
							}
						},
					});
					return;
				}
				if (this.attr.cartAttr == true) {
					this.attr.cartAttr = false
				} else {
					this.attr.cartAttr = true;
					this.$refs.pw.getCalcTrave()
				}
				this.attr.workerInfo = item;
			},
			//获取在线员工信息
			getWorkerList() {
				uni.showLoading({
					mask: true,
					title: '加载中...',
				})
				let data = {
					tag_id: this.tag_id,
					city_id: this.city_id,
					// lat: this.$util.position[1], //纬度
					// lng: this.$util.position[0], //经度
					page: this.page,
					pSize: 10,
					work_status: 0,
				}
				getWorkerList(data).then((res) => {
					if (this.cardList.length < res.total) {
						this.cardList = this.cardList.concat(res.list);
					}
					this.total = res.total;
					if (this.cardList.length >= res.total) {
						this.stop = true
					}
					this.page++;
					uni.hideLoading()
				});
			},
			//  讨论
			goDiscussion(item) {
				if (item.comments.length == 0) {
					uni.showToast({
						title: "暂无评论",
						icon: "none",
						duration: 2000,
					});
					return;
				}
				this.attr.cartstar = true;
				this.attr.productSelect = item;
			},
			changeType(iten, index) {
				this.page = 1;
				this.type = index;
				this.cardList = [];
				this.tag_id = iten.id
				this.attr.workerInfo.price = iten.price;
				this.stop = false;
				this.mescroll.resetUpScroll();
				//this.currentCardIndex = 0;
			},

			changeCard(e) {
				this.currentCardIndex = e.detail.current;
				console.log(e.detail.current)
				if (e.detail.current != 0 && e.detail.current % 9 == 0) {
					this.getWorkerList()
				}
			},
			bindPickerChange(e) {
				// console.log("picker发送选择改变，携带值为", e.detail.value);
				// this.indexx = e.detail.value;
				// this.city_id = this.array[this.indexx].adcode;
				// this.getWorkerLists(this.tag_id);

			},
			bindDateChange: function(e) {
				this.date = e.detail.value;
			},
			bindTimeChange: function(e) {
				this.time = e.detail.value;
			},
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
				await payOrderHandle(data, this.order_id);
			},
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

	.swiper-slide {
		height: 95%;
		text-align: center;
		font-size: 18px;
		background: #fff;
		/* Center slide text vertically */
		display: -webkit-box;
		display: -ms-flexbox;
		display: -webkit-flex;
		display: flex;
		-webkit-box-pack: center;
		-ms-flex-pack: center;
		-webkit-justify-content: center;
		justify-content: center;
		-webkit-box-align: center;
		-ms-flex-align: center;
		-webkit-align-items: center;
		align-items: center;
		transition: 300ms;
		transform: scale(0.8);
		border-radius: 12px;
	}

	.swiper-slide-active,
	.swiper-slide-duplicate-active {
		transform: scale(1);
	}

	.lervor-card-page {
		display: flex;
		flex-direction: column;

		view,
		text,
		image {
			box-sizing: border-box;
		}

		.card-swiper {
			width: 100%;
			height: 600rpx; // 轮播图片的高度
			background: #fff;

			.card-item {
				transition: transform 0.3s; // 缩放动画播放 0.3S
				border-radius: 10rpx;
				overflow: hidden;
				display: flex;
				flex-direction: column;
				width: 100%;
				height: 100%;
				padding: 26rpx 36rpx 0;
				color: #ffffff;
				position: relative;
				z-index: 999;

				.card-bg {
					position: absolute;
					left: 0;
					right: 0;
					bottom: 0;
					width: 100%;
					height: 100%;
					z-index: -1;
				}

				.card-title {
					font-size: 38rpx;
					font-weight: bold;
					height: 50rpx;
					overflow: hidden;
				}

				.card-tip {
					font-size: 22rpx;
					margin-top: 18rpx;
				}

				.card-price {
					font-size: 60rpx;
					font-weight: bold;
					margin-top: 64rpx;

					&:before {
						content: "￥";
						font-size: 20rpx;
						margin-right: 2rpx;
						font-weight: normal;
					}
				}
			}

			.card-item-default {
				transform: scale(0.85, 0.85) translateY(10rpx); // 缩小到原来的 0.96，并沿Y轴向下移动 50rpx
			}
		}
	}

	// 轮播图
	.info {
		&-swiper {
			background-color: rgba(0, 0, 0, 0.45);
			height: 180rpx;
			position: absolute;
			left: 0;
			right: 0;
			bottom: 0;
		}

		&-info {
			// margin-left: 32rpx;
			// margin-top: 14rpx;
			padding: 14rpx 20rpx;
		}

		&-name {
			width: 100%;
			display: flex;
			height: 25px;
			align-items: center;

			text {
				font-size: 18px;
			}

			image {
				margin-left: 14rpx;
			}
		}

		&-distance {
			width: 100%;
			display: flex;
			height: 22px;
			align-items: center;

			text {
				color: #ebe597;
				font-size: 12px;
				margin-left: 14rpx;
			}
		}

		&-discussion {
			width: 100%;
			display: flex;
			justify-content: space-between;
			height: 30px;
			align-items: center;

			text:nth-child(1) {
				color: #ebe597;
				font-size: 12px;
				border-bottom: 1px solid;
			}
		}

		&-konw {
			color: #9ad4ff;
			font-size: 12px;
			border-bottom: 1px solid;
		}

		&-see {
			width: 120rpx;
			height: 40rpx;
			padding: 0 5px;
			color: #000;
			font-size: 12px;
			text-align: center;
			line-height: 40rpx;
			background-color: #fbe6bc;
			border-radius: 90px;
			z-index: 82;
		}
	}

	.banner {
		position: relative;
		margin-top: 16rpx;
		width: 96%;
		margin-left: 2%;

		&-info {
			position: absolute;
			left: 20rpx;
			color: #794b00;
			top: 100rpx;

			text {
				color: #fc5f40;
			}
		}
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
			border-bottom: 1px solid #ccc;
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

	.lists {
		width: 96%;
		margin-left: 2%;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;

		&-info {
			width: 49%;
			background-color: #fff;
			border-radius: 10rpx;
			position: relative;
			margin-top: 8px;
			overflow: hidden;
		}

		&-image {
			width: 100%;
		}

		&-swiper {
			background-color: rgba(0, 0, 0, 0.45);
			position: absolute;
			left: 0;
			right: 0;
			bottom: 0;
		}

		&-inlist {
			padding: 2rpx 8rpx 10rpx 8rpx;
		}

		&-name {
			display: flex;
			justify-content: space-between;

			text:nth-child(1) {
				font-size: 18px;
				font-weight: 600;
			}
		}

		&-distance {
			text {
				color: #dd4400;
				font-size: 12px;
			}
		}

		&-discussion {
			display: flex;
			justify-content: space-between;
		}

		&-reward {
			width: 100rpx;
			height: 40rpx;
			color: #5c0400;
			font-size: 12px;
			text-align: center;
			line-height: 40rpx;
			background-color: #fff;
			border: 1px solid #5c0400;
			border-radius: 10rpx;
		}

		&-see {
			width: 100rpx;
			height: 40rpx;
			color: #5c0400;
			font-size: 12px;
			text-align: center;
			line-height: 40rpx;
			background-color: pink;
			border-radius: 10rpx;
			z-index: 300;
			opacity: 1;
		}
	}

	.share {
		position: relative;

		.mask {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background: rgba(0, 0, 0, 0.5);
			z-index: 1;
		}

		.share-content {
			position: absolute;
			right: 20rpx;
			top: 10rpx;
			z-index: 2;
			color: #fff;
			font-size: 60rpx;
		}
	}
</style>