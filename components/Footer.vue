<template>
  <view>
    <view class="footer-bg"></view>
    <view style="z-index:800;"
      id="footer"
      :class="[isIpx ? 'iphonex-footer' : '', 'acea-row row-middle'] "
    >
      <view
        class="item"
        v-for="(item, footerIndex) in footerList"
        :key="footerIndex"
        @click="goHome(item, footerIndex)"
      >
        <image
           style="height:38px;width:38px"
          :src="footerIndex == tabtarIndex ? item.selectedIconPath : item.iconPath"
        />

      </view>
    </view>
  </view>
</template>
<script>
import { mapState, mapMutations, mapActions } from "vuex";
export default {
  name: "Footer",
  props: {
    tabtarIndex: {
      type: Number,
      default: 0,
    },
  },
  data: function () {
    return {
      footerList: [
        {
          pagePath: "/pages/home/index",
          iconPath: require("@/static/icon-home.png"),
          selectedIconPath: require("@/static/icon-home-hot.png"),
        },
        {
          pagePath: "/pages/shop/GoodsClass/index",
          iconPath: require("@/static/icon-class.png"),
          selectedIconPath: require("@/static/icon-class-hot.png"),
        },

        {
          pagePath: "/pages/user/User/index",
          iconPath: require("@/static/icon-user.png"),
          selectedIconPath: require("@/static/icon-user-hot.png"),
        },
      ],
      isIpx: false,
    };
  },

  methods: {
    goHome(item, footerIndex) {
      //   this.tabtarIndex = footerIndex;
      //   setTimeout(()=>{
      uni.navigateTo({
        url: item.pagePath,
      });
      //   },500)
      // this.$youter.push(item.pagePath)
    },
  },
  mounted() {},
};
</script>
