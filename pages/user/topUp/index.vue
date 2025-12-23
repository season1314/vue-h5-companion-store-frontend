<template>
  <view class="topUp">

    <!--当前余额 -->
    <view class="balance">
      <view class="item">
        当前余额
      </view>
      <view class="item">
        {{balance}}元
      </view>
      <view class="item">
        <view
          class="itemrow"
          @click="goDeatil(0)"
        >
          充值记录
        </view>
        <view
          class="itemrow"
          @click="goDeatil(1)"
        >
          余额明细
        </view>
      </view>

    </view>
    <!-- 充值 -->

    <view class="recharge">
      <view
        v-for="(item,index) in rechargeList"
        :key="index"
        @click="changeItem(item,index)"
        :class="index==current?'item  active':'item'"
      >
        <image src="@/static/cz.png" />

        <view class="num">
          <view class="numc">
            <text> 充</text>
            <text>{{item.num}}</text>
          </view>
          <view class="nums">
            <text> 送</text>
            <text>{{item.send}}</text>
          </view>
        </view>
      </view>

    </view>

    <!-- 定义额度 -->

    <view class="quota">

      <view class="title">
        自定义充值
      </view>
      <view>
        <input
          placeholder="请输入充值金额"
          v-model='accton'
          @focus='changeInpt'
        />
      </view>

    </view>

    <view class="inlude">
      <view class="item">
        1.充值的本金和金额均不可提现、转移、转赠。
      </view>
      <view class="item">
        2.充值套餐赠送金额部分不可进行退款。
      </view>
      <view class="item">
        3.使用范围：本平台所有项目购买、以及交通费用支付。
      </view>
    </view>

    <view
      class="logon"
      @click="gopay"
    >充值并支付</view>
    <Payment
      v-model="pay"
      :types="payType"
      @checked="toPay"
      :balance="nowMoney"
    ></Payment>
  </view>
</template>
<script>
import Payment from "@/components/Payment";
import sendVerifyCode from "@/mixins/SendVerifyCode";
import { getRechargePay } from "@/api/user";
import attrs, { required, alpha_num, chs_phone } from "@/utils/validate";
import { validatorDefaultCatch } from "@/utils/dialog";
import myMixins from "@/mixins/mixin.js";
import { handleGetUserInfo } from "@/utils";

const BACK_URL = "login_back_url";

export default {
  name: "topUp",
  mixins: [sendVerifyCode, myMixins],
  components: {
    Payment,
  },
  data: function () {
    return {
      rechargeList: [
        {
          num: 1000,
          send: 50,
        },
        {
          num: 3000,
          send: 200,
        },
        {
          num: 6000,
          send: 500,
        },
        {
          num: 10000,
          send: 1000,
        },
      ],
      balance: 0, //余额
      info: {}, //充值信息
      current: -1,
      accton: "", //充值金额
      pay: false,
      payType: ["yue", "alipay", "weixin"],
      nowMoney: 0,
    };
  },
  onLoad() {
      document.title = "充值"
    this.balance = this.$yroute.query.balance;
  },
  methods: {
    //   充值选择
    changeItem(item, index) {
      this.current = index;
      this.info = item;
      this.accton = "";
    },
    goDeatil(type) {
      this.$yrouter.push({
        path: "/pages/user/lintDetail/index",
        query: {
          type,
        },
      });
    },
    // 输入框输入金额
    changeInpt() {
      this.info = {};
      this.current = -1;
    },

    async gopay() {
		uni.showLoading({
			mask:true,
			title:'提交中...'
		})
      let that = this;
      if (JSON.stringify(that.info) == "{}" && that.accton == "") {
        uni.showToast({
          title: "请选择或输入充值金额",
          icon: "none",
          duration: 2000,
        });
        return;
      } else if (JSON.stringify(that.info) == "{}" && that.accton < 1) {
        uni.showToast({
          title: "输入充值金额需大于0",
          icon: "none",
          duration: 2000,
        });
        return;
      }
      let data;
      if (JSON.stringify(that.info) == "{}") {
        data = {
          price: that.accton,
        };
      } else {
        data = {
          price: that.info.num,
          zsong: that.info.send,
        };
      }

      getRechargePay(data).then((res) => {
		  uni.hideToast()
        let orderInfo = {
          nonceStr: res.orderInfo.nonceStr,
          package: res.orderInfo.package,
          paySign: res.orderInfo.paySign,
          signType: res.orderInfo.signType,
          timestamp: res.orderInfo.timestamp,
        };

        this.wxPay(orderInfo);
      });
      //   this.pay = true;
    },

    // 协议选择
    radioClick() {
      this.agreementChecked = !this.agreementChecked;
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
    width: 70%;
  }
  .phoneCode {
    width: 30%;
    text-align: center;
    color: #5574cc;
    background-color: #fff;
    padding: 12rpx;
    font-size: 28rpx;
    border-radius: 30rpx;
  }
}
.whiteBg {
  margin: 50rpx 0;
}

.register .whiteBg .logon {
  background: #ffd8d6;
  color: #5c0400;
}
</style>
