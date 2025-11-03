<template>
  <ui_container>
    <ui_space>
      <div class="row">
        <div class="col-lg-6 col-md-8">
          <div class="shadow rounded-2">
            <h5 class="p-4 otp_title p-3">تغيير رقم الجوال :</h5>
            <hr class="m-0 p-0" />
            <form @submit.prevent="change_phone"  class="p-4">
              <div class="form-group mb-4">
                <label class="form-label" id="phone"> رقم الجوال </label>
                <div class="with_cun_select" :class="{ active: isActive }">
                  <input
                    type="number"
                    id="phone"
                    class="main_input form-control text-start phone"
                    v-model="phone"
                    placeholder="من فضلك ادخل رقم الجوال"
                    @focus="isActive = true"
                    @blur="isActive = false"
                  />
                  <dv class="card d-flex justify-content-center dropdown_card">
                    <Dropdown
                      v-model="selectedCountry"
                      :options="countries"
                      optionLabel="name"
                    >
                      <template #value="slotProps">
                        <div v-if="slotProps.value" class="flex-group-me gap-1">
                          <img
                            :alt="slotProps.value.label"
                            :src="slotProps.value.flag"
                            style="width: 20px"
                          />
                          <div class="f-10">
                            {{ slotProps.value.calling_code }}
                          </div>
                        </div>
                        <span v-else>
                          {{ slotProps.placeholder }}
                        </span>
                      </template>
                      <template #option="slotProps">
                        <div class="flex-group-me gap-1">
                          <img
                            :alt="slotProps.option.key"
                            :src="slotProps.option.flag"
                            width="20rem"
                          />
                          <div class="f-10">
                            {{ slotProps.option.calling_code }}
                          </div>
                        </div>
                      </template>
                    </Dropdown>
                  </dv>
                </div>
              </div>
              <div v-if="phoneValidNum" class="error-message">
                من فضلك ادخل رقم الجوال مكون من 9 : 10 أرقام
              </div>
              <ui_btn
                mode="btn main_btn w-75 mb-4 mx-auto"
                type="submit"
                :disabled="loading_btn"
              >
                <span> تأكيد </span>
                <span
                  class="spinner-border spinner-border-sm ms-2"
                  v-if="loading_btn"
                  role="status"
                  aria-hidden="true"
                ></span>
              </ui_btn>

              <home_instalBtn main />
            </form>
          </div>
        </div>
      </div>
    </ui_space>
  </ui_container>
</template>
<script setup>
/*************** DATA **************** */
const selectedCountry = ref();
const isActive = ref(false);
const phone = ref();
const { successToast, errorToast } = toastMsg();
const { countries, countries_loading, getCountries } = useCountries();
const store = useAuthStore();
const { token } = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${useAuthStore().token}`,
  },
};
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
// login method
const change_phone = async () => {
  const fd = new FormData();
  fd.append("phone", phone.value);
  fd.append("country_key" , selectedCountry.value.id)
  const res = await useAuthStore().updatePhone(fd);
  if (res.status == "success") {
    successToast(res.msg);
    useRouter().push({ path: "/settings/change_phone/update" });
  } else {
    errorToast(res.msg);
  }
};
onMounted(async () => {
  await getCountries();
  if (!countries_loading.value) {
    countries.value = countries.value;
    selectedCountry.value = countries.value[0];
  }
});
</script>
