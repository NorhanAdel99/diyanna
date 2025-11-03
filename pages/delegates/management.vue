<template>
    <ui_container>
      <ui_space>
        <div class="row">
          <div class="col-md-8">
            <div class="flex_between">
              <ui_main_title> ادارة المناديب </ui_main_title>
              <NuxtLink
                class="contain_order_icon_modal cursor-pointer mb-3"
                to="/delegates/add"
              >
                <img
                  src="@/assets/images/plus.svg"
                  alt="order_icon"
                  class="order_icon_modal"
                />
              </NuxtLink>
            </div>
            <delegates_show :delegates="delegates" :loading="loading" @get_delegates="getDelegates" />
          </div>
        </div>
      </ui_space>
    </ui_container>
</template>
<script setup>
// !** data ** ! //
const gstore = useGlobalStore();
const loading = ref(true);
const delegates = ref([]);
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { successToast, errorToast } = toastMsg();

// !** methods ** ! //
const getDelegates = async () => {
  loading.value = true;
  const res = await axios.get("company/delegates", config);
  if (res.data.key == "success") {
    delegates.value = res.data.data.delegates;
    console.log(delegates.value);
  } else {
    errorToast(res.data.msg);
  }
  loading.value = false;
};
// !** onMounted ** ! //
onMounted(() => {
  getDelegates();
  gstore.set_management(true);
});
onUnmounted(() => {
  gstore.set_management(false);
});
</script>
