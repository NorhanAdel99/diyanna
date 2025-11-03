<template>
  <main>
    <div v-if="loading">
      <skeleton height="3rem" class="w-50 mx-auto"></skeleton>

      <skeleton width="6rem" height="1rem" class="mb-3"></skeleton>

      <ui_main_card class="mb-4">
        <div class="flex_between">
          <div>
            <skeleton width="5rem" height="1rem" class="mb-2"></skeleton>
            <skeleton width="6rem" height="1rem"></skeleton>
          </div>
          <div>
            <skeleton width="5rem" height="1rem" class="mb-2"></skeleton>
            <skeleton width="6rem" height="1rem"></skeleton>
          </div>
          <div>
            <skeleton width="5rem" height="1rem" class="mb-2"></skeleton>
            <skeleton width="6rem" height="1rem"></skeleton>
          </div>
        </div>
        <hr class="my-3 p-0" />
        <div>
          <skeleton width="5rem" height="1rem" class="mb-2"></skeleton>
          <skeleton width="6rem" height="1rem"></skeleton>
        </div>
      </ui_main_card>
      <skeleton width="6rem" height="1rem" class="mb-3"></skeleton>

      <ui_main_card class="mb-4">
        <div class="flex_between">
          <skeleton width="6rem" height="1rem"></skeleton>
          <skeleton width="6rem" height="1rem"></skeleton>
        </div>
        <hr class="my-3 p-0" />
        <div class="flex_between">
          <div>
            <skeleton width="5rem" height="1rem" class="mb-2"></skeleton>
            <skeleton width="6rem" height="1rem"></skeleton>
          </div>
          <div>
            <skeleton width="5rem" height="1rem" class="mb-2"></skeleton>
            <skeleton width="6rem" height="1rem"></skeleton>
          </div>
          <div>
            <skeleton width="5rem" height="1rem" class="mb-2"></skeleton>
            <skeleton width="6rem" height="1rem"></skeleton>
          </div>
        </div>
        <hr class="my-3 p-0" />
        <div>
          <skeleton width="5rem" height="1rem" class="mb-2"></skeleton>
          <skeleton width="6rem" height="1rem"></skeleton>
        </div>
      </ui_main_card>
    </div>
    <div v-if="!loading">
      <div class="flex_center">
        <ui_btn
          v-if="main_data.orders.length > 0"
          mode="btn main_btn w-40 font-bold p-3 f-17 mb-4"
          @click="settlement_request"
        >
          طلب تسوية
        </ui_btn>
      </div>
      <h5 class="mb-3">الاجماليات</h5>

      <financial_transactions_settlement_card
        settlement="total"
        :total="main_data?.total"
      />
      <h5 class="mb-3">الطلبات المستحقة</h5>
      <financial_transactions_settlement_card
        settlement="due"
        v-for="order in main_data?.orders"
        :key="order.id"
        :order="order"
      />
      <shared_no_data v-if="main_data?.orders.length == 0">
        لا توجد طلبات مستحقة
      </shared_no_data>
    </div>
  </main>
</template>
<script setup>
// !** data ** ! //
const loading_btn = ref(false);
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

// !** Methods ** ! //
const getData = async () => {
  loading.value = true;
  try {
    const { data } = await axios.get("company/due-financial", config);
    main_data.value = data.data;
    console.log(main_data.value.total);
    loading.value = false;
  } finally {
    loading.value = false;
  }
};
const settlement_request = async () => {
  loading_btn.value = true;
  await axios
    .post("company/send-settlement-request", {}, config)
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        // navigateTo("/financial_transactions/id");
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      errorToast(err);
    })
    .finally(() => {
      loading_btn.value = false;
    });
};
// !** mounted ** ! //
onMounted(() => {
  getData();
});
</script>
