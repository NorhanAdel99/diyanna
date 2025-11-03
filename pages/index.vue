<template>
  <ui_container>
    <ui_space>
      <ui_main_title> الرئيسية </ui_main_title>
      <tabs orders_type />
      <orders-all :orders="orders" :loading="loading" />
    </ui_space>
  </ui_container>
</template>
<script setup>
// !** data ** ! //
const axios = useApi();
const gstore = useGlobalStore();
const { type } = storeToRefs(gstore);
const store = useAuthStore()
const { token } = storeToRefs(store);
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
  if (type.value === "normal") {
    url = `/company/home?order_type=0`;
  } else {
    url = `/company/home?order_type=1`;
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
  () => type.value,
  () => {
    get_orders();
  }
);
</script>