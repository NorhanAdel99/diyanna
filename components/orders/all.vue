<template>
    <div class="row justify-content-center">
      <div class="col-md-10">
        <!-- loading -->
        <div class="row" v-if="loading">
          <div class="row">
            <div class="col-lg-6 col-md-12 mb-4" v-for="i in 5" :key="i">
              <ordersSkelton></ordersSkelton>
            </div>
          </div>
        </div>
        <!-- data -->
        <div class="row" v-else>
          <div class="col-lg-6 col-md-12 mb-4" v-for="order in orders" :key="order.id">
            <ordersCard :order="order" />
          </div>
        </div>
        <div v-if="!loading && orders.length == 0">
        <shared_no_data>
          لا يوجد طلبات 
        </shared_no_data>
        </div>
      </div>
    </div>
</template>
<script setup>
// !** data ** ! //
const props = defineProps({
  order_type: {
    type: String,
    required: true,
  },
  orders: {
    type: Array,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  orders:{
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    required: true
  }
});

</script>
