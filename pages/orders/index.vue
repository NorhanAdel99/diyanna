<template>
    <ui_container>
      <ui_space>
        <ui_main_title> الطلبات </ui_main_title>
        <tabs orders_status />
        <orders-all :orders="orders" :loading="loading" />

      </ui_space>
    </ui_container>
</template>
<script setup>
// !** data ** ! //
const gstore = useGlobalStore();
const { status } = storeToRefs(gstore);
//  !** methods ** ! //
const axios = useApi();
const store = useAuthStore()
const {token} = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const orders = ref([]);
const loading = ref(true);
//  !** methods ** ! //
const get_orders = () => {
  loading.value = true;
  let url = ""; 
  // inprogress | finished
  if (status.value === "current") {
    url = `provider/orders?status=inprogress`;
  } else {
    url = `provider/orders?status=finished`;
  }
  console.log(url);
  axios.get(url, config)
    .then((res) => {
      if (res.data.key === "success") {
        orders.value = res.data.data.orders;
      }
    })
    .catch((error) => {
      console.error("Error fetching orders:", error);
    })
    .finally(() => {
      loading.value = false;
    });
};

onMounted(() => {
  get_orders();
})

// !** watch ** ! //
watch(
  () => status.value,
  () => {
    get_orders();
  }
);
</script>
