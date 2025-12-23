<template>
	<view class="addAddress absolute">
		<view class="list">
			<view class="item acea-row row-between-wrapper">
				<view class="name">个人简介</view>
				<textarea type="text" placeholder="" v-model="desc" />
			</view>
			<view class="item row-between-wrapper">
				<view class="name" style="padding: 20rpx 0;width:100%;">封面图片 （长按删除）</view>
				<view class="pictrue">
					<div class="box" v-if="img" style="margin-left:5px">
						<image style="width:77px;height:57px" :src="img" mode="aspectFill" @longpress="del(0)">
						</image>
					</div>
					<div v-else class="box" @tap="chooseImageAvar"
						style="margin-left:5px;width:77px;height:57px;border-radius: 4px 4px 4px 4px;background: #F7F7F7;border: 1px solid #D5D5D5;display:flex;flex-direction:column;justify-content: center;align-items: center;">
						<image src="@/static/ing.png" class="alter" />
						<text style="font-size: 8px;margin-top:5px;">上传照片</text>
					</div>

				</view>
			</view>
			<view class="item ">
				<view class="name" style="padding: 20rpx 0;width:100%">个人图片 （长按删除）</view>
				<view class="pictrue">
					<div class="box" v-for="(itemm,index) in imglists" :key='index'>
						<image style="width:77px;height:57px;margin-left:5px" :src="itemm" mode="aspectFill"
							@longpress="del(1,index)" ></image>
					</div>
					<div v-show="imglists.length<5" class="box" @tap="chooseImagePeople"
						style="margin-left:5px;width:77px;height:57px;border-radius: 4px 4px 4px 4px;background: #F7F7F7;border: 1px solid #D5D5D5;display:flex;flex-direction:column;justify-content: center;align-items: center;">
						<image src="@/static/ing.png" class="alter" />
						<text style="font-size: 8px;margin-top:5px;">上传照片</text>
					</div>
				</view>
			</view>
		</view>

		<view></view>
		<view class="keepBnt bg-color-pink" @tap="submit">保存</view>
		<!-- <view
      class="wechatAddress"
      v-if="isWechat && !id"
      @click="getAddress"
    >导入微信地址</view> -->
	</view>
</template>
<script>
	import {
		mapGetters
	} from "vuex";
	import {
		trim,
		isWeixin,
		chooseImage,
		chooseImageeople
	} from "@/utils";
	import {
		VUE_APP_API_URL
	} from "@/config";
	import {
		getupdateWorker
	} from "@/api/user";
	import cookie from "@/utils/store/cookie";
	import store from "@//store";
	import dayjs from "dayjs";
	import {
		handleGetUserInfo
	} from "@/utils";
	export default {
		name: "PersonalData",
		components: {
			// VueCoreImageUpload
		},
		data: function() {
			return {
				img: "",
				imglists: [],
				desc: ""
			};
		},
		onLoad() {
			document.title = "个人资料";
			let data = uni.getStorageSync('userInfo')
			this.img = data.users.worker.img;
			this.imglists = data.users.worker.imgs;
			this.desc = data.users.worker.desc;
		},
		methods: {
			chooseImageAvar() {
				chooseImageeople((res) => {
					this.img = res;
				});
			},
			
			chooseImagePeople() {
				// chooseImage((res) => {
				// 	this.imglists.push(res);
				// });
				chooseImageeople((res) => {
					this.imglists.push(res);
				});
			},
			del: function(type, index) {
				let that = this
				if (type == 0) {
				uni.showModal({
						title: "提示",
						// 提示文字
						content: "是否删除该图片",
						// 取消按钮的文字自定义
						cancelText: "取消",
						// 确认按钮的文字自定义
						confirmText: "确定",
						confirmColor: "#A70011",
						//取消字体的颜色
						cancelColor: "#000000",
						success: function(res) {
							if (res.confirm) {
								that.img = "" //点击确定之后执行的代码
							} else {
								console.log('cancel') //点击取消之后执行的代码
							}
						}
				});
			} else {
				uni.showModal({
					title: "提示",
					// 提示文字
					content: "是否删除该图片",
					// 取消按钮的文字自定义
					cancelText: "取消",
					// 确认按钮的文字自定义
					confirmText: "确定",
					confirmColor: "#A70011",
					//取消字体的颜色
					cancelColor: "#000000",
					success: function(res) {
						if (res.confirm) {
							that.imglists.splice(index, 1); //点击确定之后执行的代码
						} else {
							console.log('cancel') //点击取消之后执行的代码
						}
					},
				});
			}
		},
		submit: function() {
			try{
				if(this.imglists.length < 1){
					uni.showToast({
						duration:2000,
						mask:true,
						icon:'none',
						title:'至少需要一张个人图像'
					})
					return
				}
				if(!this.img){
					uni.showToast({
						duration:2000,
						mask:true,
						icon:'none',
						title:'请上传封面图像'
					})
					return
				}
				getupdateWorker({
					imgs: this.imglists,
					img: this.img, //封面图
					desc: this.desc, //简介
				}).then(
					(res) => {
						uni.showToast({
							title: res.message,
							icon: "none",
							duration: 2000,
						});
						handleGetUserInfo()
						this.$yrouter.back();
					},
					(err) => {
						uni.showToast({
							title: err.msg || err.response.data.msg || err.response.data.message,
							icon: "none",
							duration: 2000,
						});
					}
				);
				
			}catch(e){
				console.log(e)
				//TODO handle the exception
			}
		},
	},
	};
</script>
<style scoped lang="less">
	.addAddress .list .item {
		padding: 20rpx 40rpx;
		font-size: 16px;
	}

	.addAddress .list .item .name {
		padding: 20rpx 0;
	}

	.inclode {
		background-color: #d5d5d5;
		border-radius: 10rpx;
		padding: 10rpx 20rpx;
		font-size: 12px;
	}

	.pictrue {
		margin: 10rpx 0;
		display: flex;
		flex-wrap: wrap;
	}

	.alter {
		width: 50%;
		height: 50%;
	}

	.box image {
		width: 25px;
		height: 24px;
	}
</style>