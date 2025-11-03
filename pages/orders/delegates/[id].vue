<template>
      <ui_container>
        <ui_space>
          <div class="row">
            <div class="col-lg-10">
              <ui_main_title> المناديب </ui_main_title>
              <delegates_show :delegates="delegates" :loading="loading" />
            </div>
          </div>
        </ui_space>
      </ui_container>
  </template>
  <script setup>
  // !** data ** ! //
  const route = useRoute();
  const loading = ref(true);
  const delegates = ref([]);
  const axios = useApi();
  const store = useAuthStore();
  const { token } = storeToRefs(store);
  const gstore = useGlobalStore();
  const config = {
    headers: {
      Authorization: `Bearer ${token.value}`,
    },
  };
  const { successToast, errorToast } = toastMsg();
  
  // !** methods ** ! //
  const getDelegates = async () => {
    loading.value = true;
    const res = await axios.get(`company/available-delegates?order_id=${route.params.id}`, config);
    if (res.data.key == "success") {
      delegates.value = res.data.data.delegates;
      
    } else {
      errorToast(res.data.msg);
    }
    loading.value = false;
  }
  // !** onMounted ** ! //
  onMounted(() => {
    getDelegates();
  });
  </script>
  