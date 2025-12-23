<template>
	<view class="orderGoods">
		<view class="title">
			<view class="total" style="font-size:12px">订单号：{{cartInfo.order_sn}}</view>
			<view class="total" style="font-size:12px">{{getStatus( cartInfo)}}</view>
		</view>

	</view>
</template>
<script>
	const STATUS = [
		"待付路费",
		"等待接单",
		"待付服务费",
		"待核销",
		"进行中",
		"已完成",
	];
	export default {
		name: "OrderGoods",
		props: {
			cartInfo: {
				type: Object,
				default: () => {},
			},
		},
		data: function() {
			return {};
		},
		mounted: function() {},
		methods: {
			routerGo(cart) {
				this.$yrouter.push({
					path: "/pages/shop/GoodsEvaluate/index",
					query: {
						id: cart.unique
					},
				});
			},
			getStatus(order) {
				return STATUS[order.status];
			},
		},
	};
</script>