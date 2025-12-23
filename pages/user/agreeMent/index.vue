<template>
  <view>

    <view class="classname">
      <view id="demo" style="background-color:#fff;padding:0 5px;">
      </view>
    </view>

  </view>
</template>
<script>
import { getAgreement } from "@/api/user";
export default {
  name: "agreeMent",

  data: function () {
    return {
      connt: "",
    };
  },
  onLoad() {
    let type = this.$yroute.query.type;
    this.goMent(type);
  },
  mounted: function () {},
  methods: {
    goMent(type) {
      getAgreement({
        type,
      }).then((res) => {
        let x = document.getElementById("demo"); // 找到元素
        x.innerHTML = res.data.content; // 改变内容
      });
    },
  },
};
</script>
<style scoped lang='less'>
.classname {
  font-size: 16px;
  font-weight: 600;
}
</style>
