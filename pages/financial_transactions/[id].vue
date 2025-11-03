<template>
  <main>
    <ui_container>
      <ui_space>
        <div v-if="loading">
          <div v-if="loading">
            <skeleton height="3rem" class="w-25 mb-3"></skeleton>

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
        </div>
        <div v-else>
          <!-- محتاجه كي status -->
          <div
            v-if="main_data?.status === 'accepted'"
            class="main_border py-2 px-6 rounded-3 w-fc font-bold text-center rounded-3 f-17 mb-4"
          >
            تهانيا تم قبول طلبك
          </div>
          <div
            v-else
            class="main_border py-2 px-6 rounded-3 w-fc font-bold text-center rounded-3 f-17 mb-4"
          >
            عفوا تم رفض طلبك
          </div>
          <h5 class="mb-3">الاجماليات</h5>
          <financial_transactions_settlement_card
            settlement="total"
            :total="main_data?.total"
          />
          <h5 class="mb-3" v-if="main_data?.status !== 'refused'">
            الطلبات المستحقة
          </h5>
          <div class="main_card mb-4" v-if="main_data?.status === 'refused'">
            <div class="settlement_title">سبب الرفض</div>
            <hr class="my-3 p-0" />
            <div class="settlment_sub_title gap-3">
              {{ main_data?.refused_reason }}
            </div>
          </div>

          <financial_transactions_settlement_card
            settlement="due"
            v-for="order in main_data?.orders"
            :key="order"
            :order="order"
          />
        </div>
      </ui_space>
    </ui_container>
  </main>
</template>
<script setup>
// !** data ** ! //
const loading = ref(true);
const main_data = ref({});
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
// !** Methods ** ! //
const getData = async () => {
  loading.value = true;
  try {
    const { data } = await axios.get(
      `company/settlement-details?id=${route.params.id}`,
      config
    );
    main_data.value = data.data;
    console.log(main_data.value);
    loading.value = false;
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
</script>
