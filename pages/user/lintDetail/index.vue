<template>
<view>
    <Quotalist :typex='type'></Quotalist>
  </view>
</template>
<script>
import { getRechargePay} from '@/api/user'
import Quotalist from '@/components/quotalist.vue'

export default {
  name: 'CommissionDetails',
  components: {
    Quotalist,
  },
  props: {},
  data: function() {
    return {
     type:''
    }
  },
  onLoad(){
document.title = "明细"
  },
  mounted: function() {
      this.type=this.$yroute.query.type
  },

  methods: {


  },
}
</script>
