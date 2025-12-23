<template>
  <view>
    <view class="product-window" :class="attr.cartstar === true ? 'on' : ''"  style="height:800rpx;z-index:999;">
      <view class="textpic row-between-wrapper">
        <view class="pictruex">
               <view  class="picimg"  style="width:120rpx;margin:0 auto">
          <image  :src="attr.productSelect.img" class="image" />
               </view>
          <view style="text-align:center">
              {{attr.productSelect.nick_name}}
          </view>
               <view style="text-align:center">
             {{attr.productSelect.desc}}
          </view>
        </view>
  
        <view class="iconfont icon-guanbi" @click="closeAttr"></view>
      </view>
    <view  style="overflow: auto;height:600rpx;padding:30rpx  0">
      <view v-for="(item,index) in attr.productSelect.comments " :key="index"   style="padding:0  20rpx" >
      <view  class="line"></view>

            <view class="text">
         <view  class="tetximag" style="display:flex">
             <view class="avImg">
        <image  :src="item.user.avatar"   />
             </view>
         
         <view  class="name">
             <view  style="font-size:12px">
                 {{item.user.nick_name}}
         </view>
         <view  style="font-size:12px;opcity:0.7">
            {{item.date}}
         </view>
         </view>
         </view>
         <view  class="star" style="dispaly:flex">
             <view style="margin:auto 0">
   
         <image src="@/static/starY.png"  style="width:20rpx;height:20rpx;margin-left:5px;line-height:30rpx"  v-for="(itn,inx) in Math.ceil(item.star)" :key="inx"/>
             </view>

                 <view style="margin:auto 0">
   
                  <image src="@/static/starN.png" style="width:20rpx;height:20rpx" v-for="(its,ins) in 5-Math.ceil(item.star)" :key="ins" />

             </view>
         </view>
        
        </view>
      <view   style="padding: 15rpx 0">
   {{item.content}}
      </view>
      </view>
    </view>
    </view>
    <view
      class="mask"
      @touchmove.prevent
      :hidden="attr.cartAttr === false"
      @click="closeAttr"
    ></view>
  </view>
</template>
<script>
export default {
  name: "ProductWindow",
  props: {
    isIntegral:Boolean,
    attr: {
      type: Object,
      default: () => {},
    },
    cartNum: {
      type: Number,
      default: () =>{},
    },
  },
  data: function () {
    return {};
  },
  mounted: function () {
	  console.log(this.attr,"attr")

  },
  watch: {
    attr(nextAttr) {
  
    },
  },
// computed:{
// cartNum:function(){
//     return  this.attr.productSelect.riseNumber
// }
//   },
  methods: {
    closeAttr: function () {
        this.attr.cartstar=false
    },
    CartNumDes: function () {
      this.$emit("changeFun", { action: "ChangeCartNum", value: false });
    },
    CartNumAdd: function () {
      this.$emit("changeFun", { action: "ChangeCartNum", value: 1 });
    },
    

  },
};
</script>
