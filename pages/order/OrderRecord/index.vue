<!-- 订单记录 -->
<template>
  <view
    class="my-order"
    ref="container"
  >
    <view class="header bg-color-pink">

    </view>
    <view
      class="nav acea-row row-around  bg-color-pink"
      style="background-color: #FDD6D6;"
    >

      <view
        class="item"
        :class="{ on: type === 0 }"
        @click="changeType(0)"
      >
        <view>今日</view>

      </view>
      <view
        class="item"
        :class="{ on: type === 1 }"
        @click="changeType(1)"
      >
        <view>近七天</view>

      </view>
      <view
        class="item"
        :class="{ on: type === 3 }"
        @click="changeType(3)"
      >
        <view>本月</view>
      </view>

    </view>
    <view class="bg-color-pink  ordernum">
      <view class="ordernumber">
      {{total}}

      </view>
      <view class="ordertitle">
        订单数
      </view>
    </view>

    <view class="list">
      <view
        class="item"
        v-for="(order, orderListIndex) in orderList"
        :key="orderListIndex"
      >
        <view class="title acea-row row-between-wrapper">
          <view
            class="acea-row row-middle"
            style="font-size:12px"
          >
            订单号: {{ order.order_sn }}
          </view>
          <view class="font-color-red">{{ getStatus(order) }}</view>
        </view>
        <view @click="goOrderDetails(order)">
          <view class="item-info acea-row row-between row-top">
            <view >
              <view style="margin:10rpx 0;opacity:0.8">{{ order.create_time}}</view>
              <view  style="margin:10rpx 0;opacity:0.8" >地址:{{ order.address }}</view>

            </view>
          </view>
        </view>
      
  

      </view>
    </view>

    <Loading
      :loaded="loaded"
      :loading="loading"
	  :show="true"
    ></Loading>
  </view>
</template>
<script>
import { getWorkerOrderList, getUserHanleOrder } from "@/api/order";

import Loading from "@/components/Loading";
import Payment from "@/components/Payment";
import DataFormat from "@/components/DataFormat";
import { mapGetters } from "vuex";
import { isWeixin, dataFormat } from "@/utils";

const STATUS = [
  "",
  "未接单",
  "已接单",

];

const NAME = "MyOrder";

export default {
  name: NAME,
  data() {
    return {
      orderData: {},
      type: 0,
      page: 1,
      pSize: 10,
      loaded: false,
      loading: false,
      orderList: [],
      total:0
    };
  },
  components: {
    Loading,
    Payment,
    DataFormat,
  },
  computed: {
    ...mapGetters(["userInfo"]),
    startDate() {
      return this.getDate("start");
    },
    endDate() {
      return this.getDate("end");
    },
  },
  onLoad: function () {
      document.title = "订单记录"
    this.getWorkerOrderList(this.type);
  },
    onReachBottom() {
    !this.loading &&   this.getWorkerOrderList(this.type);
  },
  onHide: function () {
    this.orderList = [];
    this.page = 1;
    this.pSize = 20;
    this.loaded = false;
    this.loading = false;
  },
  methods: {
    reload() {
      this.changeType(this.type);
    },
    changeType(type) {
      this.type = type;
      this.orderList = [];
      this.page = 1;
      this.loaded = false;
      this.loading = false;
      this.getWorkerOrderList(type);
    },
    getWorkerOrderList(type) {
      if (this.loading || this.loaded) return;
      this.loading = true;
      getWorkerOrderList({
        page: this.page,
        pSize: this.pSize,
        status: 0,
        date: type,
      }).then((res) => {
        this.total=res.total
        this.orderList = this.orderList.concat(res.list);
        this.page++;
        this.loaded = res.list.length < this.pSize;
        this.loading = false;
      });
    },
    getStatus(order) {
      return STATUS[order.status];
    },

    toPay() {},
  },
  mounted() {},
};
</script>

<style scoped lang="less">
.my-order .header {
  height: 84rpx;
}
.my-order .nav {
  width: 100%;
}
.noCart {
  margin-top: 0.17 * 100rpx;
  padding-top: 0.1 * 100rpx;
}
.my-order .list .item .item-info .text {
    padding: 5rpx  0;
}
.my-order .list .item .item-info .text .name1{
    font-size: 16px;
        padding: 10rpx  0;
}
.ordernum {
  padding: 10rpx 0;
  text-align: center;
}
.ordernumber {
  width: 140rpx;
  height: 100rpx;
  background-color: #faeceb;
  color: #a70011;
  border-radius: 10rpx;
  font-size: 24px;
  font-weight: 600;
  line-height: 100rpx;
  margin: 0 auto;
}
.ordertitle {
  color: #696969;
  margin: 10rpx auto;
}
.noCart .pictrue {
  width: 4 * 100rpx;
  height: 3 * 100rpx;
  overflow: hidden;
  margin: 0.7 * 100rpx auto 0.5 * 100rpx auto;
}

.noCart .pictrue image {
  width: 4 * 100rpx;
  height: 3 * 100rpx;
}

</style>
