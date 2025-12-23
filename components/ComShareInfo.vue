<template>

  <view class="share">
    <view
      class="mask"
      v-if="isMask"
    ></view>

    <view
      class="share-content"
      @click="openMask"
    >···</view>
    <view
      class="share-tips"
      v-if="isMask"
    >
      <view style="text-align: end">
        <image
          class=""
          src="@/static/finger.png"
          style="width:200rpx;height:240rpx"
        ></image>
      </view>
      <view>
        <image
          src="@/static/shR.png"
          style="width:360rpx;height:100rpx;margin:20rpx 0"
        ></image>

      </view>
      <view @click="mykonw">
        <image
          class=""
          src="@/static/know.png"
          style="width:260rpx;height:100rpx"
        ></image>
      </view>

    </view>

  </view>
</template>
<script>
import myMixins from "@/mixins/mixin.js";
export default {
    name: 'ComShareInfo',
  mixins: [myMixins],
  data() {
    return {
      isMask: false,
    };
  },
  methods: {
    // 是否打开分享功能
    openMask() {
      this.isMask = !this.isMask;
      this.getWxSign();
    },
    mykonw() {
      this.isMask = false;
    },
  },
  mounted() {},
};
</script>

<style scoped lang="less">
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
    right: 10px;
    top: -32px;
    z-index: 9999;
    color: #000;
    font-size: 30px;
  }
  .share-tips {
    position: absolute;
    right: 20rpx;
    top: 10rpx;
    z-index: 2;
    text-align: center;
  }
}
</style>
