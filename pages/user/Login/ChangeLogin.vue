<template>
  <view class="register absolute">
    <view class="whiteBg">

      <!-- 文字介绍-->
      <view class="logo-include">
        <view class="logo-include-inhao">
          请选择需要登录的账号
        </view>

      </view>

      <view
        class="list "
        :class="index=== indexs? 'activelist' : ''"
        v-for='(item,index ) in List'
        :key="index"
        @click="chooseLogin(index,item)"
      >
        <view class="list-lists">

          <view>

            <view>
              {{item.sys}}
            </view>
            <view>
            
            </view>
          </view>
          <view>
            <radio-group name="radio">
              <label class="radio">
                <radio
                  color='#FF4437'
                  :checked="index == indexs?true:false"
                />
              </label>

            </radio-group>
          </view>

        </view>
      </view>

      <view
        class="logon"
        @click="loginChosseMobile"
      >登录</view>
    <view class="tip">
        登录遇到问题？
        <text  @click="gophone('027-85884968')" class="font-color-whrite">联系客服</text>
      </view>
    </view>

  </view>
</template>
<script>
import sendVerifyCode from "@/mixins/SendVerifyCode";
import { login, loginChosseMobile, registerVerify, register } from "@/api/user";
import attrs, { required, alpha_num, chs_phone } from "@/utils/validate";
import { validatorDefaultCatch } from "@/utils/dialog";
import dayjs from "dayjs";
import cookie from "@/utils/store/cookie";

import { handleGetUserInfo } from "@/utils";

const BACK_URL = "login_back_url";

export default {
  name: "Login",
  mixins: [sendVerifyCode],
  data: function () {
    return {
      List: [],
      indexs: 0,
      items: {},
    };
  },
  onLoad(option) {
    this.List = JSON.parse(option.params);
  },

  methods: {
        //电话
    gophone(phone) {
      const res = uni.getSystemInfoSync();
      // ios系统默认有个态框
      if (res.platform == "ios") {
        uni.makePhoneCall({
          phoneNumber: phone,
          success() {
            console.log("拨打成功了");
          },
          fail() {
            console.log("拨打失败");
          },
        });
      } else {
        uni.showActionSheet({
          itemList: [phone, "呼叫"],
          success: function (res) {
            if (res.tapIndex == 1) {
              uni.makePhoneCall({
                phoneNumber: phone,
              });
            }
          },
        });
      }
    },
    async chooseLogin(index, item) {
      this.indexs = index;
      this.items = item;
    },
    async loginChosseMobile() {
      if (this.items.username == undefined) {
        this.items = this.List[0];
      }
      loginChosseMobile({
        account: this.items.username,
        uid: this.items.uid,
      })
        .then((res) => {
              this.$store.commit(
              "login",
              res.data.token,
              dayjs(res.data.expires_time)
            );
            handleGetUserInfo();
        })
        .catch((err) => {
          uni.showToast({
            title:
              res.msg || res.response.data.msg || err.response.data.message,
            icon: "none",
            duration: 2000,
          });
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

  

 
  },
};
</script>

<style lang="scss" scoped>
.absolute {
  background-color: #ff5347;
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
    width: 70%;
  }
  .phoneCode {
    width: 30%;
    text-align: center;
    color: #ffffff;
    background-color: #f35749;
    padding: 12rpx;
    font-size: 28rpx;
    border-radius: 30rpx;
  }
}
/deep/.uni-input-placeholder {
  color: #ffccc7;
}
.register .whiteBg .logon {
  background: #ffffff;
  color: #ff4437;
}
.logo-img {
  image {
    width: 150rpx;
    height: 150rpx;
  }
}
.logo-include {
  color: #ffffff;
  margin: 100rpx 0;
  &-inhao {
    font-size: 48rpx;
  }
}
.list {
  background-color: #ffffff;
  border-radius: 18rpx;
  margin: 30rpx 0;
  &-lists {
    padding: 40rpx 48rpx;
    display: flex;
    justify-content: space-between;
    color: #ff4437;
  }
  &-title {
    font-size: 12rpx;
  }
}
.activelist {
  background-color: #ffa589;
}
</style>
