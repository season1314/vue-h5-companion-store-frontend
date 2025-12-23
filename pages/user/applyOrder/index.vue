<template>
	<view class="addAddress absolute" style="padding-bottom:20px;">
		<view class="list">
			<view class="item acea-row row-between-wrapper">
				<view class="name">昵称</view>
				<input type="text" placeholder="请输入昵称" v-model="userAddress.nick_name" required />
			</view>
			<view class="item acea-row row-between-wrapper">
				<view class="sex">性别</view>
				<input type="text" placeholder="eg. 男 或 女" v-model="userAddress.sex" required />
			</view>
			<view class="item acea-row row-between-wrapper">
				<view class="age">年龄</view>
				<input type="decimal" placeholder="eg. 18岁 输入 18 即可" v-model="userAddress.age" required />
			</view>
			<view class="item acea-row row-between-wrapper">
				<view class="stature">身高</view>
				<input type="decimal" placeholder="eg. 身高155cm 输入 155 即可" v-model="userAddress.stature" required />
			</view>
			<view class="item acea-row row-between-wrapper">
				<view class="weight">体重</view>
				<input type="decimal" placeholder="eg. 体重45kg 输入 45 即可" v-model="userAddress.weight" required />
			</view>
			<view class="item acea-row row-between-wrapper">
				<view class="mobile">联系电话</view>
				<input type="text" placeholder="请输入联系电话" v-model="userAddress.mobile" required />
			</view>


			<view class="item acea-row row-between-wrapper">
				<view class="name">地区</view>
				<view class="picker acea-row row-between-wrapper select-value form-control">
					<view class="address">
						<uni-data-picker :localdata="items" :map="dataMap" v-model="classes" popup-title="请选择地区"
							@change="onchange" @nodeclick="onnodeclick" :clear-icon='false'></uni-data-picker>


						<!-- <CitySelect ref="cityselect"></CitySelect> -->
						<!-- <uni-data-picker :localdata="items" popup-title="请选择班级1" @change="onchange" @nodeclick="onnodeclick"></uni-data-picker> -->
					</view>
					<!-- <view class="iconfont icon-dizhi font-color-red"></view> -->
				</view>
			</view>
			<view class="item acea-row row-between-wrapper">
				<view class="name" style="margin-top:10px">个人简介</view>
				<textarea type="text" placeholder="" v-model="userAddress.desc" required />
			</view>
			<view class="item row-between-wrapper">
				<view class="name" style="padding: 20rpx 0">封面图片</view>
				<view class="pictrue" @tap="chooseImageAvar">
					<div class="box" v-if="avatar!=''">

						<image :src="avatar" mode=""></image>
					</div>
					<div v-else class="box"
						style="width:77px;height:57px;border-radius: 4px 4px 4px 4px;background: #F7F7F7;border: 1px solid #D5D5D5;display:flex;flex-direction:column;justify-content: center;align-items: center;">
						<image src="@/static/ing.png" style="width:36px;height:36px" />
						<text style="font-size: 8px;margin-top:5px;">上传照片</text>
					</div>

				</view>
			</view>
			<view class="item ">
				<view class="name" style="padding: 20rpx 0">个人图片</view>
				<view class="pictrue" @tap="chooseImagePeople">

					<div class="box" v-for="(itemm,index) in avatarPeople" :key='index'>

						<image :src="itemm" mode=""></image>
					</div>
					<div v-show="avatarPeople.length<5" class="box"
						style="width:77px;height:57px;border-radius: 4px 4px 4px 4px;background: #F7F7F7;border: 1px solid #D5D5D5;display:flex;flex-direction:column;justify-content: center;align-items: center;">
						<image src="@/static/ing.png" style="width:36px;height:36px" />
						<text style="font-size: 8px;margin-top:5px;">上传照片</text>
					</div>

				</view>
			</view>
		</view>

		<view></view>
		<view class="keepBnt bg-color-pink" @tap="submit">确认</view>
		<!-- <view
      class="wechatAddress"
      v-if="isWechat && !id"
      @click="getAddress"
    >导入微信地址</view> -->
	</view>
</template>

<script type="text/babel">
	import { areaData } from "@/utils/city.js";
import CitySelect from "@/components/CitySelect";
import { getapplyWorker } from "@/api/user";
import attrs, { required, chs_mobile } from "@/utils/validate";
import { validatorDefaultCatch } from "@/utils/dialog";
import { VUE_APP_API_URL } from "@/config";
import { isWeixin, chooseImage, chooseImageeople } from "@/utils";
	import {
		handleGetUserInfo
	} from "@/utils";
import { mapGetters } from "vuex";
import { Encryptwx, Decryptwx } from "@/api/au";
 import   city_arr  from  "@/api/city-data.js"
export default {
  name: "Applyorder",
  components: {
    CitySelect,
  },
  data() {
    return {
      avatar: "",
      avatarPeople: [],
      district: [],
      id: 0,
      userAddress: {},
      dataMap: { text: "label", value: "value" },
      isWechat: isWeixin(),
      classes: "1-2",
    //   dataTree: city_arr,
      items: [],
      province_id: "", //省ID
      city_id: "", //市ID
      district_id: "", //区ID
    };
  },
  computed: mapGetters(["location"]),
  onLoad() {
  let cityw=[]
  cityw.push(city_arr[16].children[0])
    let cityL= {
        label: "湖北省",
value: "420000",
children:cityw
    }
this.items.push(cityL)
    document.title = "申请接单";
    uni.removeStorageSync("avarImg");
    uni.removeStorageSync("avatarPeople");
  },

  methods: {
    chooseImageAvar() {
      if (this.avatar != "") {
        return;
      }
      chooseImageeople((res) => {
        this.avatar = res;
      });
    },
    chooseImagePeople() {
      chooseImage("avatarPeople", (res) => {
        this.avatarPeople = res;
      });
    },

    onnodeclick(e) {},
    onchange(e) {
      (this.province_id = e.detail.value[0].value), //省ID
        (this.city_id = e.detail.value[1].value), //市ID
        (this.district_id = e.detail.value[2].value); //区ID
    },
    async submit() {
      try {
        let that = this,
          data = {
            nick_name: this.userAddress.nick_name,
            mobile: this.userAddress.mobile,
            age: parseInt(this.userAddress.age),
            desc: this.userAddress.desc,
            weight: parseFloat(this.userAddress.weight),
            stature: parseFloat(this.userAddress.stature),
            sex: this.userAddress.sex,
            province_id: this.province_id, //省ID
            city_id: this.city_id, //市ID
            district_id: this.district_id, //区ID
            img: this.avatar,
            imgs: this.avatarPeople,
            lat: this.$util.position[1], //纬度
            lng: this.$util.position[0], //经度
          };
		  if(data.mobile && data.mobile.length != 11){
			  uni.showToast({
			  	mask:true,
				icon:'none',
				title:'手机号有误',
				duration:2000
			  })
			  return
		  }
		  if(data.age < 18 || data.age > 80){
		  			uni.showToast({
		  			  	mask:true,
		  				icon:'none',
		  				title:'年龄需在18岁至80岁之前',
		  				duration:2000
		  			  })
		  			  return
		  }
        await getapplyWorker(data).then((res) => {
          uni.showToast({
            title: res.message,
            icon: "none",
            duration: 2000,
          });
		  //刷一遍用户信息在返回
		  handleGetUserInfo()
          that.$yrouter.back();
        });
      } catch (err) {
        console.log(err, "errrrrrrrrrrrrr");
        uni.showToast({
          title: err.msg || err.response.data.msg || err.response.data.message,
          icon: "none",
          duration: 2000,
        });
      }
    },
  },
};
</script>

<style lang="less">
	.address {
		text {
			width: 100%;
			display: block;
		}
	}

	.pictrue {
		margin: 10rpx 0;
		display: flex;
		flex-wrap: wrap;
	}

	.alter {
		width: 40px;
		height: 40px;
	}

	.box image {
		width: 130rpx;
		height: 130rpx;
		margin: 0 20rpx;
	}

	.title {
		font-size: 14px;
		font-weight: bold;
		margin: 20px 0 5px 0;
	}

	.data-pickerview {
		height: 400px;
		border: 1px #e5e5e5 solid;
	}

	.popper__arrow {
		top: -6px;
		left: 50%;
		margin-right: 3px;
		border-top-width: 0;
		border-bottom-color: #ebeef5;
	}

	.popper__arrow {
		top: -6px;
		left: 50%;
		margin-right: 3px;
		border-top-width: 0;
		border-bottom-color: #ebeef5;
	}

	/deep/.input-value-border {
		border: 0px solid;
	}

	/deep/.input-value {
		padding: 0;
	}

	/deep/.item-text {
		width: 100%;
		text-align: center;
		line-height: 49px;
	}

	/deep/.addAddress .list .item .address {
		width: 0;
	}

	/deep/.placeholder {
		font-size: 16px;
	}
</style>