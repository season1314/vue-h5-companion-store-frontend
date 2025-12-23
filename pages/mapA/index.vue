<template>
  <view>
    <iframe
      id="mapPage"
      width="100%"
      :height="height"
      frameborder="0"
      :src="'https://apis.map.qq.com/tools/locpicker?search=1&type=1&key=XOLBZ-2DMWB-E5CUM-JTZPZ-T7LK3-SSF2Q&referer=myapp&coord='+latlng"
    >
    </iframe>
  </view>
</template>
<script>
import { getWxSign } from "../../api/public";
// #ifdef H5
var jWeixin = require("jweixin-module");
//#endif
export default {
  data() {
    return {
      latlng: "114.27096,30.60147",
      height: window.screen.height,
    };
  },
  computed: {
    // height() {
    //   return this.systemInfo.windowHeight + "px";
    // },
  },
  onLoad() {
    document.title = "地图";
    let that = this;
    this.latlng = this.$util.position[1] + "," + this.$util.position[0];
  },
  onReady() {
    let that = this;
    this.$nextTick(function () {
      window.addEventListener("message", function (event) {
        console.log(event, 333);
        let data = event.data;
        let address = data.poiaddress;
        let item = {
          location: data.latlng.lng + "," + data.latlng.lat,
          name: data.poiname,
          address: address,
        };
        uni.showModal({
          title: "提示",
          content: `是否定位到${address}附近吗?`,
          success: (res) => {
            if (res.confirm) {
              uni.navigateBack();
              uni.$emit("selectAddress", item);
            } else {
              console.log("取消选择");
            }
          },
        });
      });
    });
  },
  methods:{	  
  }
};
</script>