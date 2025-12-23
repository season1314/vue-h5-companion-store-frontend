<template>
  <view class="Loads acea-row row-center-wrapper" v-if="loading || !loaded" style="margin-top: 20rpx;">
    <template v-if="loading && show == true">
      <view class="iconfont icon-jiazai loading acea-row row-center-wrapper"></view>
      正在加载中
    </template>
    <template v-if="!loading && show == true">
        <view>
      上拉加载更多  
        </view>
        <view>
        </view>
    </template>
	<template v-if="show == false">
	    <view>
	       我也是有底线的
	    </view>
	    <view>
	    </view>
	</template>

  </view>
</template>

<script>
  export default {
    name: "Loading",
    props: {
      loaded: Boolean,
      loading: Boolean,
	  show:Boolean
    }
  };
</script>
