<template>
    <ui_container>
      <ui_space>
        <div class="row">
          <div class="col-lg-8 col-md-10">
            <div class="flex_between mb-3" v-if="loading">
              <skeleton width="5rem" height="1rem" />
              <skeleton size="3rem" shape="circle" />
            </div>
            <div class="flex_between" v-else>
              <ui_main_title> الصلاحيات </ui_main_title>
              <NuxtLink
                class="contain_order_icon_modal cursor-pointer mb-3"
                :to="`/premisions/edit/${user.id}`"
              >
                <img
                  src="@/assets/images/Edit_icon.svg"
                  alt="order_icon"
                  class="order_icon_modal"
                />
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="col-lg-5 col-md-8">
          <div v-if="loading">
            <div class="id_card p-5 mb-38">
              <skeleton width="10rem" height="1rem" />
            </div>
            <div class="id_card p-5">
              <div class="d-flex gap-2 align-items-center">
                <skeleton width="1rem" height="1rem" />

                <skeleton width="5.5rem" height="1rem" />
              </div>
              <skeleton
                width="7rem"
                height="1rem"
                v-for="i in 3"
                :key="i"
                class="mt-3"
              />
            </div>
            <!-- <skeleton size="3rem" shape="circle" /> -->
          </div>
          <div v-else>
            <sharedIdCard type="details" :user="user" />
            <div class="id_card p-3">
              <div class="text-muted f-15 mb-3">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/note-2-bulk.svg"
                />
                <span class="text-muted f-15"> الصلاحيات </span>
              </div>
              <ul class="list-style px-4">
                <li v-for="i in user.roles" :key="i" class="mb-3">
                  <span v-if="i == 'delegates'"> المناديب </span>
                  <span v-if="i == 'finance'"> المعاملات الماليه </span>
                  <span v-if="i == 'orders'"> الطلبات </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </ui_space>
    </ui_container>
</template>
<script setup>
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const { successToast, errorToast } = toastMsg();
const user = ref({});
const route = useRoute();
const loading = ref(true);
// !** methods ** ! //
const get_user = async () => {
  try {
    const { data } = await axios.get(
      `company/role-details?id=${route.params.id}`,
      {
        headers: { Authorization: `Bearer ${token.value}` },
      }
    );
    user.value = data.data.role;
  } catch (error) {
    errorToast(error);
  } finally {
    loading.value = false;
  }
};
// !** mounted ** ! //
onMounted(() => {
  get_user();
});
</script>
