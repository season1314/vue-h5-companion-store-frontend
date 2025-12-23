<template>
	<view>
		<view class="banner-swiper-box" :style="'height:' + windowHeight + 'px;width:100%'">
			<swiper class="banner-carousel Shop-selector-rect" circular :autoplay="true"
				:style="'height:' + windowHeight + 'px'">
				<swiper-item v-for="(item, index) in sliderImageArr" :key="index" class="carousel-item">
					<image style="width:100%" :src="item.thumburl" mode="widthFix" lazy-load>
					</image>
				</swiper-item>
			</swiper>
			<!-- 	<view class="banner-swiper-dots">
				<text :class="swiperCurrent === index ? 'banner-dot-active' : 'banner-dot'"
					v-for="(dot, index) in sliderImageArr.length" :key="index"></text>
			</view> -->
		</view>
		<view class="main-box">
			<view class="home_content_box">
				<image mode="heightFix" src="@/static/play.png" style="height:35px;margin: 10rpx 0 0 40rpx" />
				<!-- 菜单 -->
				<!-- <Menu :list="homeData" style="margin-top:19px;"></Menu> -->
				<view style="width:100%;display:flex;flex-wrap:wrap;justify-content:center;min-height:200px" @click="goNext">
					<view class="mainBox" v-for="(item,index) in homeData">
						<image style="height:32px;width:32px" :src="item.thumb" lazy-load></image>
						<text  style="font-size:12px;margin-top:10px;color:#5C0400">{{item.name}}</text>
					</view>
				</view>
			</view>
			<view style="width:95.2%;margin-top:8px;">
				<image style="width:100%" mode="widthFix" src="@/static/1234.png" />
			</view>
		</view>
		<!-- 导航栏预留位-->
		<view style="width:100%;height:80px"></view>
		<Footer :tabtarIndex="0"></Footer>

		<!-- #ifdef H5 -->
		<!-- <view class="bottomSpace" style='line-height:100rpx'>正在使用H5方式浏览</view> -->
		<!-- #endif -->
	</view>
</template>
<script>
	import Footer from "@/components/Footer.vue";
	import {
		getAdvertList
	} from "@/api/order"
	import {
		getCanvas,
	} from "@/api/public";
	export default {
		name: "Index",
		components: {
			Footer,
		},
		props: {},
		data: function() {
			return {
				homeData: [],
				coordinate: "",
				windowHeight: uni.getSystemInfoSync().windowWidth * 400 / 750,
				sliderImageArr: []
			};
		},
		created() {
			getCanvas()
				.then((res) => {
					this.homeData = res.list;
					console.log(res)
				})
				.catch((error) => {
					if (!error) {
						return;
					}
				});
			getAdvertList().then(res => {
				this.sliderImageArr = res.list
			})
			
		},
		onLoad() {
			this.$nextTick(() => {
				document.title = "77导玩";
			});
		},
		methods: {
			goNext() {
				uni.navigateTo({
					url: '/pages/shop/GoodsClass/index',
				});
			}
		},
	};
</script>
<style scoped lang="less">
	.mainBox{
		width:25%;
		margin-top:20px;
		display:flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		
		
	}
	.home_content_box {
		width: 95.2%;
		background-color: #fff;
		border-radius: 8px 8px 8px 8px;
		padding-bottom: 10px;
	}

	.index {
		background-color: #f6f6f6;
	}

	.swiper-item {
		height: 100%;
	}

	.fixed-header {
		position: fixed;
		z-index: 99;
		// #ifdef H5
		top: 88rpx;
		// #endif

		// #ifndef H5
		top: 0;
		// #endif
		left: 0;
		right: 0;
		background: #fff;
		box-shadow: 0 0 20rpx -10rpx #aaa;

		&+.fixed-header-box {
			height: 98rpx;
		}
	}

	.head_box {
		width: 750rpx;
		// background: #fff;
		transition: all linear 0.3s;

		/deep/.cuIcon-back {
			display: none;
		}

		.nav-title {
			font-size: 38rpx;
			font-family: PingFang SC;
			font-weight: 500;
			color: #fff;
		}
	}

	.cu-bar.fixed {
		position: fixed;
		width: 100%;
		top: 0;
		z-index: 1024;
		// box-shadow: 0 1upx 6upx rgba(0, 0, 0, 0.1);
	}

	.cu-bar {
		box-sizing: border-box;

		.index .header {
			//height: 64rpx;
			// width: 100%;
			// padding: 0 30rpx;
			// box-sizing: border-box;
		}
	}

	.header-search {
		transition: all linear 0.3s;
	}

	.cu-bar .action {
		display: -webkit-box;
		display: -webkit-flex;
		display: flex;
		align-items: center;
		height: 100%;
		max-height: 100%;

		&:first-child {
			margin-left: 15px;
			font-size: 15px;
		}
	}

	.head_box {}

	.nav-title {
		margin-left: 20rpx;
		line-height: 40px;
	}

	.index {
		.uni-noticebar {
			margin-bottom: 0;
		}
	}


	.main-box {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 6px;
	}
</style>