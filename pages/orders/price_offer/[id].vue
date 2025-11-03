<template>
  <ui_container>
    <ui_space>
      <!-- <ui_main_title> عرض سعر  </ui_main_title> -->
      <div class="row">
        <div class="col-lg-6 col-md-8">
          <div class="shadow rounded-2">
            <h6 class="p-3 font-bold">ارسال عرض سعر</h6>
            <hr class="p-0 m-0" />
            <div class="p-3">
              <form @submit.prevent="send_price_offer">
                <input_main
                  type="number"
                  placeholder="من فضلك اضف مبلغ العربون"
                  v-model="amount"
                  :min="1"
                >
                  مبلغ العربون
                </input_main>
                <div v-if="amountValid" class="error-message">
                  مبلغ العربون يجب أن يكون رقمًا أكبر من 0
                </div>
                <input_main
                  type="number"
                  placeholder="من فضلك اضف السعر الاجمالي"
                  v-model="price"
                  :min="parseFloat(amount) + 1"
                >
                  السعر الاجمالي
                </input_main>
                <div v-if="priceValid" class="error-message">
                  السعر الإجمالي يجب أن يكون أكبر من 0 وأكبر من مبلغ العربون
                </div>
                <ui_btn
                  mode="btn main_btn lg mx-auto"
                  type="submit"
                  :disabled="loading_btn"
                >
                  <span> ارسال </span>
                  <span
                    class="spinner-border spinner-border-sm ms-2"
                    v-if="loading_btn"
                    role="status"
                    aria-hidden="true"
                  ></span>
                </ui_btn>
              </form>
            </div>
          </div>
        </div>
      </div>
    </ui_space>
  </ui_container>
</template>
<script setup>
// !** data ** ! //
const axios = useApi();
const gstore = useGlobalStore();
const store = useAuthStore();
const { token } = storeToRefs(store);
const price = ref("");
const amount = ref("");
const route = useRoute();
const loading_btn = ref(false);
const amountValid = ref(false);
const priceValid = ref(false);
const allValid = ref();
const { successToast, errorToast } = toastMsg();
// !** methods ** ! //
const validateForm = () => {
  const numericAmount = parseFloat(amount.value);
  const numericPrice = parseFloat(price.value);

  amountValid.value = !numericAmount || numericAmount <= 0;
  priceValid.value =
    !numericPrice || numericPrice <= 0 || numericPrice <= numericAmount;

  allValid.value = !(amountValid.value || priceValid.value);
  return allValid.value;
};
const send_price_offer = () => {
  loading_btn.value = true;
  if (!validateForm()) {
    loading_btn.value = false;
    return;
  }
  gstore.set_page_name("price_offer");

  gstore.setpriceOffer(amount.value, price.value);
  navigateTo(`/orders/delegates/${route.params.id}`);
  successToast("تم الارسال بنجاح");
 
};
</script>
