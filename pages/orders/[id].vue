<template>
  <div>
    <ui_container>
    <ui_space>
      <div class="row justify-content-center">
        <div class="col-md-10">
          <orders-details :order="order" :loading="loading" />
        </div>
      </div>
    </ui_space>
  </ui_container>
  </div>

</template>
<script setup>
// !** data ** ! //

const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const loading = ref(true);
const order = ref({});
const route = useRoute();
// !** method ** ! //
const get_orders = () => {
  loading.value = true;
  axios
    .get(`provider/single-order?order_id=${route.params.id}`, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      order.value = res.data.data.order;
      loading.value = false;
    })
    .catch((err) => {
      loading.value = false;
      console.log(err);
    });
};
// !** onMounted ** ! //
onMounted(() => {
  get_orders();
});
</script>
