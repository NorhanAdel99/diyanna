<template>
  <main>
    <div v-if="loading" class="animate__fadeIn animate__animated">
      <ui_main_card class="mb-4" v-for="i in 2" :key="i">
        <div class="flex_between">
          <skeleton width="6rem" height="1rem"></skeleton>
          <skeleton width="6rem" height="1rem"></skeleton>
        </div>
        <hr class="my-3 p-0" />
        <skeleton width="100%" height="1.5rem"></skeleton>
        <hr class="my-3 p-0" />
        <div class="flex_between">
         <div>
          <skeleton width="6rem" height="1rem" class="mb-2"></skeleton>
          <skeleton width="6rem" height="1rem"></skeleton>
         </div>
          <skeleton width="6rem" height="1rem"></skeleton>
        </div>
      </ui_main_card>
    </div>
    <div class="animate__fadeIn animate__animated" v-else>
      <financial_transactions_settlement_card
        settlement="new_and_finished"
        v-for="order in main_data"
        :key="order.id"
        :order="order"
      />
    </div>
    <div v-if="!loading && main_data && main_data.length == 0">
      <shared_no_data> لا توجد تسويات </shared_no_data>
    </div>
  </main>
</template>
<script setup>
// !** data ** ! //
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { successToast, errorToast } = toastMsg();
const loading = ref(true);
const main_data = ref();
const gstore = useGlobalStore();
const { settlement } = storeToRefs(gstore);
// !** Methods ** ! //
const getData = async () => {
  loading.value = true;
  try {
    let response; // Declare response outside of condition

    if (settlement.value === "new_settlement") {
      response = await axios.get("company/settlements?status=pending", config);
    } else if (settlement.value === "completed_settlement") {
      response = await axios.get("company/settlements?status=finished", config);
    } else {
      loading.value = false;
      return;
    }

    main_data.value = response.data.data.settlements; // Assign data properly
    console.log(main_data.value);
  } catch (error) {
    errorToast("Error fetching data");
    console.error(error);
  } finally {
    loading.value = false;
  }
};
// !** mounted ** ! //
onMounted(() => {
  getData();
});
// watch
watch(
  () => settlement.value, // Watch the value, not the ref itself
  (newVal) => {
    if (newVal) {
      getData();
    }
  }
);
</script>
