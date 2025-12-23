<template>
  <view
    class="commission-details"
    ref="container"
  >
    <view class="time">
      <view class="headerCon">
        <view>
          <view class="uni-list-cell-db">
            <picker
              mode="date"
              :value="date"
              :start="startDate"
              fields='month'
              :end="endDate"
              @change.prevent="bindDateChange"
            >

              <view class="uni-input">{{date}}<text style="margin-left:10rpx;font-size:18px">v</text></view>
            </picker>
          </view>
        </view>
      </view>
    </view>
    <view
      class="sign-record"
      ref="content"
      v-if="infoList.length>0"
    >
      <view class="list">
        <view
          class="item"
          v-for="(item, infoIndex) in infoList"
          :key="infoIndex"
        >
          <view class="listn">
            <view class="itemn acea-row row-between-wrapper">
              <view>
                <view class="name">{{item.title}}</view>
                <view style="margin:32rpx 0">订单号:{{item.order_sn}}</view>
                <view>{{item.date}}</view>
              </view>
              <view class="num">{{ item.amount<0?item.amount:'+'+item.amount}}</view>

            </view>
          </view>
        </view>
      </view>
    </view>

    <view v-else>
      <image
        src="@/static/nodata.jpg"
        style="width:100%;height:80vh"
      />

    </view>
    <Loading
      :loaded="loaded"
      :loading="loading"
    ></Loading>
  </view>
</template>
<script>
import { getRechargeLog } from "@/api/user";
import Loading from "@/components/Loading";

export default {
  name: "CommissionDetails",
  components: {
    Loading,
  },
  props: {
    typex: {
      type: String,
    },
  },
  data() {
    const currentDate = this.getDate({
      format: true,
    });
    return {
      date: currentDate,

      time: "12:01",
      infoList: [],
      commission: 0,
      where: {
        page: 1,
        pSize: 50,
      },
      type: "",
      loaded: false,
      loading: false,
    };
  },
  computed: {
    startDate() {
      return this.getDate("start");
    },
    endDate() {
      return this.getDate("end");
    },
  },
  watch: {
    typex() {
      this.type = this.typex;
      this.getIndex();
    },
  },
  onReachBottom() {
    !this.loading && this.getIndex();
  },

  mounted: function () {},

  methods: {
    bindDateChange(e) {
      this.date = e.detail.value;
      this.infoList = [];
      this.where.page = 1;
      this.loaded = false;
      this.getIndex();
    },

    getDate(type) {
      const date = new Date();
      let year = date.getFullYear();
      let month = date.getMonth() + 1;

      if (type === "start") {
        year = year - 60;
      } else if (type === "end") {
        year = year + 2;
      }
      month = month > 9 ? month : "0" + month;

      return `${year}-${month}`;
    },

    getIndex() {
      let that = this;
       if (that.loading || that.loaded) return;
        that.loading = true;
      getRechargeLog({
        page: that.where.page,
        pSize: that.where.pSize,
        type: that.type,
        date: that.date,
      }).then(
        (res) => {
          that.infoList = that.infoList.concat(res.list);

          that.where.page += 1;
          that.loading = false;
          that.loaded = res.list.length < that.where.pSize;
        },
        (err) => {
          uni.showToast({
            title:
              err.msg || err.response.data.msg || err.response.data.message,
            icon: "none",
            duration: 2000,
          });
        }
      );
    },
  },
};
</script>
<style scoped>
.time {
  background-color: #f2cac8;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 12px;
  padding-left: 30rpx;
}
</style>
