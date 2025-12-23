<!-- 评价 -->
<template>
  <view class="user">
    <view>

      <view class="picTxt acea-row  row-between-wrapper">
        <view class="picTxt-title">
          服务评价
        </view>
        <view class="star">
          <image
            v-for="(item) in numY"
            @click="changeStarY"
            src="@/static/starY.png"
            style="width:20rpx;height:20rpx;margin:0 2px ;line-height:30rpx"
          />
          <image
            v-for="(iten) in num"
            @click="changeStar"
            src="@/static/starN.png"
            style="width:20rpx;height:20rpx;margin:0 2px ;"
          />

        </view>
      </view>
      <view class="picTxt-evalute">
        <textarea
          placeholder="请输入评价"
          class="evlaute-content"
          v-model="content"
        ></textarea>
      </view>
      <view class="agreement  ">
        <view class="  agreement-all">
          <view class="agreement-title">
            <radio-group class="radio-group-wrap">

              <view class="dagou-left">
                <radio
                  value="agreementSelected"
                  :checked="agreementChecked"
                  @click="radioClick"
                  style="transform:scale(0.7)"
                ></radio>
              </view>
            </radio-group>
            <view>
              匿名评价
            </view>
          </view>
          <view
            class="keepBnt bg-color-pink"
            @click="goComment"
          >

            发布评论

          </view>
        </view>
      </view>

    </view>
  </view>
</template>
<script>
import SwitchWindow from "@/components/SwitchWindow";
import { getCommentWorker } from "@/api/user";

export default {
  name: "evaluate",
  components: {
    SwitchWindow,
  },
  props: {},
  data: function () {
    return {
      flag: false,
      agreementChecked: false,
      num: 5,
      numY: 0,
      content: "", //
      order_id: "",
      w_id: "",
    };
  },

  onLoad() {
    document.title = "评价";
    this.w_id = this.$yroute.query.worker_id,
      this.order_id = this.$yroute.query.id;
  },
  methods: {
    changeStar() {
      this.numY += 1;
      this.num -= 1;
    },
    changeStarY() {
      this.numY -= 1;
      this.num += 1;
    },
    radioClick() {
      this.agreementChecked = !this.agreementChecked;
    },
    goComment() {
      getCommentWorker({
        w_id: this.w_id, //员工
        content: this.content, //内容
        star: this.numY, //评星
        order_id: this.order_id,
      })
        .then((res) => {
          uni.showToast({
            title: res.message,
            icon: "none",
            duration: 2000,
          });
          setTimeout(()=>{
          this.$yrouter.push("/pages/shop/GoodsClass/index");

          },500)
        })
        .catch((err) => {
          uni.showToast({
            title: err.msg || err.response.data.msg || err.data.message,
            icon: "none",
            duration: 2000,
          });
        });
    },
  },
  watch: {},
};
</script>

<style lang="less" scoped>
uni-page-wrapper {
  height: 88vh;
}
uni-page {
  height: 95%;
}
.agreement {
  position: absolute;
  padding: 10px 30rpx;
  bottom: 20px;
  width: 100%;
  &-all {
    display: flex;
    justify-content: space-between;
  }
  &-title {
    display: flex;
  }
}
.keepBnt {
  width: 180rpx;
  text-align: center;
  padding: 20rpx;
  color: #5c0400;
}
.picTxt {
  margin: 50rpx 30rpx;
  border-bottom: 1px solid #ccc;
  padding: 10rpx 0;
  &-title {
  }
  .star {
  }
  &-evalute {
    margin: 50rpx 30rpx;
    border: 1px solid #ccc;
    padding: 10rpx;
  }
}
</style>
