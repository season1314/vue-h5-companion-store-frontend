<template>
	<view class="register absolute" style="background-color:#fff;">
		<image mode="widthFix" style="width:100%" src='@/static/11.png' />
		<view class="whiteBg" v-if="formItem === 1">
			<!-- 手机号登录  -->
			<view class="list" :hidden="current !== 0" style="margin-top:90rpx">

				<form>
					<view class="item getPhoneCode">
						<view class="phoneInput acea-row row-between-wrapper">
							<input type="text" placeholder="请输入手机号" v-model="mobile" required />
						</view>

					</view>
					<view class=" getPhoneCode">
						<view class="phoneInput acea-row row-between-wrapper  codeSy">
							<input type="text" placeholder="请输入验证码" v-model="code" required />

						</view>
						<view class="phoneCode" @click="sendCode">
							{{ clockText }}
						</view>
					</view>
					<view class="agreement">
						<view class="agreement-title">
							<radio-group class="radio-group-wrap">

								<view class="dagou-left">
									<radio value="agreementSelected" :checked="agreementChecked" @click="radioClick"
										style="transform:scale(0.7)"></radio>
								</view>
							</radio-group>

						</view>
						<view class="agreement-title">
							我已阅读并同意
							<text @click="goMent(1)">《用户协议》</text> , <text @click="goMent(2)">《隐私协议》</text>,<text
								@click="goMent(3)">《下单协议》</text>。
						</view>
					</view>

				</form>
			</view>

			<view class="logon" @click="loginMobile">登录</view>
		</view>

	</view>
</template>
<script>
	import sendVerifyCode from "@/mixins/SendVerifyCode";
	import {

		loginMobile,
		registerVerify,

	} from "@/api/user";
	import attrs, {
		required,
		alpha_num,
		chs_phone
	} from "@/utils/validate";
	import {
		validatorDefaultCatch
	} from "@/utils/dialog";


	import {
		handleGetUserInfo
	} from "@/utils";

	const BACK_URL = "login_back_url";

	export default {
		name: "Login",
		mixins: [sendVerifyCode],
		data: function() {
			return {
				//   navList: ['手机号登录', '密码登录'],
				// navList: ["手机号登录",],
				current: 0,
				mobile: "",
				password: "",
				code: "",
				inviteCode: "",
				formItem: 1,
				type: "login",
				timer: null,
				clock: 60,
				agreementChecked: false,
				clockText: "获取验证码",
			};
		},
		onLoad() {
			document.title = "登录";
			let getToken = uni.getStorageSync("storage_key");
			if (getToken) {
				this.$yrouter.push({
					path: "/pages/user/User/index",
				});
				return;
			}
		},
		methods: {
			async loginMobile() {
				//   this.$yrouter.push({
				//   path: "/pages/user/User",
				// });
				// return

				var that = this;
				const {
					mobile,
					code
				} = that;
				this.agreementChecked;
				if (!that.agreementChecked) {
					uni.showToast({
						title: "请先同意协议",
						icon: "none",
						duration: 2000,
					});
					return;
				}

				try {
					await that
						.$validator({
							mobile: [
								required(required.message("手机号码")),
								chs_phone(chs_phone.message()),
							],
							code: [
								required(required.message("验证码")),
								alpha_num(alpha_num.message("验证码")),
							],
						})
						.validate({
							mobile,
							code,
						});
				} catch (e) {
					return validatorDefaultCatch(e);
				}
				let openid = uni.getStorageSync("storage_openid");
				loginMobile({
						login_type: 1,
						mobile: that.mobile,
						code: that.code, //验证码
						openid: openid,
						unionid: "",
					})
					.then((res) => {
						handleGetUserInfo();
						this.$yrouter.push({
							path: "/pages/user/User/index",
						});
					})
					.catch((err) => {
						console.log(err, "66666");
						uni.showToast({
							title: err.msg || err.data.msg || err.data.message,
							icon: "none",
							duration: 2000,
						});
						handleGetUserInfo();
					});
				// .then(res => {
				// 	that.$store.commit("login", res.data.token, dayjs(res.data.expires_time));
				// 	handleGetUserInfo();
				// })
				// .catch(err => {
				// 	console.log(err)
				// 	uni.showToast({
				// 	  title: err.msg || err.response.data.msg || err.response.data.message,
				// 	  icon: "none",
				// 	  duration: 2000
				// 	});
				// });
			},

			// 获取验证码
			async codex() {
				const {
					mobile
				} = this;
				try {
					await this.$validator({
						mobile: [
							required(required.message("手机号码")),
							chs_phone(chs_phone.message()),
						],
					}).validate({
						mobile,
					});
				} catch (e) {
					return validatorDefaultCatch(e);
				}
				if (this.formItem == 2) this.type = "register";
				this.showCode();
			},
			// 手机号登录获取验证码
			async sendCode() {
				const {
					mobile
				} = this;
				try {
					console.log(mobile, "------------------mobile");
					await this.$validator({
						mobile: [
							required(required.message("手机号码")),
							chs_phone(chs_phone.message()),
						],
					}).validate({
						mobile,
					});
				} catch (e) {
					return validatorDefaultCatch(e);
				}
				// 倒计时
				if (this.clock !== 60) {
					return;
				}
				this.clock--;
				this.clockText = `${this.clock} 秒`;
				this.timer = setInterval(() => {
					if (parseInt(this.clock) === 1) {
						clearTimeout(this.timer);
						this.clock = 60;
						this.clockText = "获取验证码";
						return;
					}
					this.clock--;
					if (this.clock < 10) this.clock = `0${this.clock}`;
					this.clockText = `${this.clock} 秒`;
				}, 1000);
				this.showCode();
			},
			// 验证码请求
			showCode() {
				return registerVerify({
						mobile: this.mobile,
						type: "LOGONTemplateID",
					})
					.then((res) => {
						uni.showToast({
							title: res.message,
							icon: "none",
							duration: 2000,
						});
						//   this.sendCode();
					})
					.catch((err) => {
						uni.showToast({
							title: err.message || err.data.msg || err.data.message,
							icon: "none",
							duration: 2000,
						});
						if (err.msg == "账号不存在") {
							this.clock = 60;
							this.clockText = "获取验证码";
							clearTimeout(this.timer);
							return;
						}
					});
			},
			navTap(index) {
				this.current = index;
			},
			// 协议选择
			radioClick() {
				this.agreementChecked = !this.agreementChecked;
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
		},
	};
</script>

<style lang="scss" scoped>
	.agreement {
		display: flex;
		margin: 10px 0;

		&-title {
			font-size: 12px;
		}
	}

	.absolute {
		background-color: red($color: #000000);
	}

	.register .whiteBg .title .item {
		border-bottom: 2px solid;
	}

	.register .whiteBg .title .item.on {
		border-bottom-color: #f35749;
	}

	.getPhoneCode {
		display: flex;
		justify-content: space-between;

		.phoneInput {
			width: 60%;
		}

		.phoneCode {
			width: 33%;
			text-align: center;
			color: #5574cc;
			border: 1px solid #5574cc;
			font-size: 28rpx;
			border-radius: 10rpx;
			margin: auto 0;
			padding: 20rpx 0;
		}
	}

	.whiteBg {
		margin: 50rpx 0;
		display: flex;
		flex-direction: column;
		justify-items: center;
		align-items: center;

	}

	.register .whiteBg .logon {
		background: #ffd8d6;
		color: #5c0400;
		width: 100%;
	}

	.logo-img {
		width: 100%;
		display: flex;
		align-items: center;

		image {
			width: 100%;
			height: 340rpx;
		}
	}

	.codeSy {
		padding: 9px 0 8px 21px;
		position: relative;
		border: 1px solid #ccc;
		border-radius: 10rpx;
	}
</style>