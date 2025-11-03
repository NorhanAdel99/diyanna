<template>
    <main>
        <delegates_tabs />

        <delegates_details_personal_data v-if="active_data == 'personal_data'" :delegate="delegate" :loading="loading" />
        <delegates_details_car_data v-if="active_data == 'car_data'" :delegate="delegate" :loading="loading" />

    </main>
</template>
<script setup>
// !** data ** ! //
const gstore = useGlobalStore();
const { active_data } = storeToRefs(gstore);
const loading = ref(true);
const delegate = ref({});
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { successToast, errorToast } = toastMsg();
const route = useRoute();
// !** methods ** ! //
const get_delegate_details = async () => {
  loading.value = true;
  const res = await axios.get(`company/delegate-details?delegate_id=${route.params.id}`, config);
  if (res.data.key == "success") {
    delegate.value = res.data.data.delegate;
  } else {
    errorToast(res.data.msg);
  }
  loading.value = false;
};
// !** onMounted ** ! //
onMounted(() => {
  get_delegate_details();

});

</script>