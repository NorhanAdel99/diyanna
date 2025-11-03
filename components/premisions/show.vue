<template>
    <div class="row" v-if="loading">
      <div class="col-sm-6" v-for="i in 4" :key="i">
        <div class="id_card p-5 mb-3">
          <skeleton width="10rem" height="1rem" />
        </div>
      </div>
    </div>
    <div class="row" v-else>
      <div class="col-sm-6" v-for="user in users" :key="user">
        <sharedIdCard type="premision" :user="user"></sharedIdCard>
      </div>
    </div>
    <div v-if="!loading && users.length == 0">
        <shared_no_data>
          لا يوجد مستخدمين 
        </shared_no_data>
    </div>
</template>
<script setup>
// !** data ** ! //
const axios = useApi();
const { token } = storeToRefs(useAuthStore());
const users = ref([]);
const loading = ref(true);

// !** Methods ** ! //
const get_roles = async () => {
  loading.value = true;
  try {
    const res = await axios.get("company/roles", {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    });
    if (res.data.key == "success") {
      users.value = res.data.data.roles;
    }
  } catch (err) {
    console.log(err);
  } finally {
    loading.value = false;
  }
};
// !** Mounted ** ! //
onMounted(async () => {
  await get_roles();
});
</script>
