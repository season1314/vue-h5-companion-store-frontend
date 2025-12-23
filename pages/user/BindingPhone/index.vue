<template>
  <view class="ChangePassword">
    <view class="list">
      <view class="item">
        <input
       
          placeholder="请输入姓名"
          v-model="name"
        />
      </view>
      <view class="item">
        <input
          type="number"
          placeholder="请输入手机号码"
          v-model="phone"
        />
      </view>
      <view class="item">
        <input
          type="number"
          placeholder="请输入身份证号"
          v-model="cer_code"
        />
      </view>
    </view>
    <view style="display:flex">
      <view
        class="confirmBnt1  confirmBnt"
        @click="concel"
      >取消</view>
      <view
        class="confirmBnt bg-color-pink"
        @click="confirmBnagdin"
      >确认绑定</view>
    </view>

  </view>
</template>
<script>
import { setAuthorization } from "@/api/user";
import { mapGetters } from "vuex";
export default {
  name: "BindingPhone",
  components: {},
  props: {},
  data: function () {
    return {
      cer_code: "",
      phone: "", //手机号
      name: "",
    };
  },
  computed: mapGetters(["userInfo"]),
  onLoad () {
      document.title = "实名认证"
  },
  methods: {
    concel() {
      this.$yrouter.push("/pages/user/User/index");
    },
    confirmBnagdin() {
      let that = this;
      const { phone, cer_code } = that;

      setAuthorization({
        mobile: phone,
        cer_code,
        name:this.name,
      })
        .then((res) => {
          uni.showToast({
            title: "认证成功",
            icon: "none",
            duration: 2000,
          });
          this.$yrouter.push("/pages/user/User/index");
        })
        .catch((err) => {
          uni.showToast({
            title:
              err.msg || err.response.data.msg || err.response.data.message,
            icon: "none",
            duration: 2000,
          });
        });
    },
  },
};
</script>

<style lang=""></style>
