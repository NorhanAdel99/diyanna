<template>
    <ui_container>
      <ui_space>
        <!-- <ui_main_title> عرض سعر  </ui_main_title> -->
        <div class="row">
          <div class="col-lg-6 col-md-8">
            <div class="shadow rounded-2 p-3">
              <h6 class="mb-3 font-bold text-center">تعديل بيانات المستخدم</h6>
              <h6 class="text-muted text-center">قم بتعديل البيانات الاتيه</h6>
              <div class="p-3">
                <form @submit.prevent="update_user">
                  <input_main
                    type="text"
                    placeholder="أسم المستخدم"
                    v-model="name"
                    id="inputId"
                  >
                    أسم المستخدم
                  </input_main>
                  <div v-if="nameValid" class="error-message">
                    من فضلك ادخل اسم المستخدم
                  </div>
                  <div class="form-group mb-3">
                    <label class="form-label" for="phone"> رقم الجوال </label>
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
                      <div
                        class="card d-flex justify-content-center dropdown_card"
                      >
                        <Dropdown
                          v-model="selectedCountry"
                          :options="countries"
                          optionLabel="name"
                        >
                          <template #value="slotProps">
                            <div
                              v-if="slotProps.value"
                              class="flex-group-me gap-1"
                            >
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
                      </div>
                    </div>
                  </div>
                  <div v-if="phoneValidNum" class="error-message">
                    من فضلك ادخل رقم الجوال
                  </div>
                  <div class="form-group mb-4">
                    <label class="form-label"> الصلاحيات </label>
                    <div class="flex_start flex-wrap gap-3">
                      <div v-for="r in roles" :key="r" class="mn-30">
                        <input
                          type="checkbox"
                          v-model="role"
                          class="chechbox_input"
                          :id="'check-' + r.id"
                          :value="r.id"
                          hidden
                        />
                        <label :for="'check-' + r.id" class="check_label">
                          <font-awesome-icon
                            :icon="['far', 'square-check']"
                            v-if="role.includes(r.id)"
                          />

                          <font-awesome-icon :icon="['far', 'square']" v-else />
                          <span v-if="r.role == 'delegates'"> المناديب </span>
                          <span v-if="r.role == 'finance'">
                            المعاملات الماليه
                          </span>
                          <span v-if="r.role == 'orders'"> الطلبات </span>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div v-if="roleValid" class="error-message">
                    من فضلك اختر صلاحية واحدًا على الأقل
                  </div>
                  <ui_btn mode="btn main_btn xlg mx-auto p-4" type="submit">
                    ارسال
                  </ui_btn>
                </form>
              </div>
            </div>
          </div>
        </div>
        <Dialog
          v-model:visible="done"
          class="custom_modal_class"
          modal
          :style="{ width: '30rem' }"
        >
          <img src="@/assets/images/done.gif" alt="done" class="done_gif" />
          <p class="dialog_text">تهانينا تم تعديل بيانات المستخدم بنجاح</p>
        </Dialog>
      </ui_space>
    </ui_container>
</template>
<script setup>
import img from "~/assets/images/saudi.svg";

// !** data ** ! //
const name = ref("");
const phone = ref("");
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const { successToast, errorToast } = toastMsg();
const user = ref({});
const route = useRoute();
const loading = ref(true);
const loading_btn = ref(false);
const selectedCountry = ref();
const { countries, countries_loading, getCountries } = useCountries();
const isActive = ref(false);
const done = ref(false);
const role = ref([]);
const { roles, roles_loading, getRoles } = useRoles();
const { categories, categories_loading, getCategories } = useCategories();
//validation
const phoneValidNum = ref(false);
const nameValid = ref(false);
const roleValid = ref(false);
const allValid = ref();

// !************************* methods *************************! //
// !** validate form ** ! //
const validateForm = () => {
  // Validate name
  nameValid.value = !name.value.trim();
  const phoneNumber = phone.value.toString();
  phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;
  if (role.value.length === 0) {
    roleValid.value = true;
  } else {
    roleValid.value = false;
  }

  allValid.value = !(nameValid.value || phoneValidNum.value || roleValid.value);
  return allValid.value;
};

// !** udate user ** ! //
const update_user = () => {
  loading_btn.value = true;
  if (!validateForm()) {
    loading_btn.value = false;
    return;
  }
  const fd = new FormData();
  fd.append("name", name.value);
  fd.append("phone", phone.value);
  fd.append("country_key", selectedCountry.value.calling_code);
  fd.append("roles", JSON.stringify(role.value));
  fd.append("id", user.value.id);

  axios
    .post("company/update-role", fd, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      if (res.data.key == "success") {
        done.value = true;
        setTimeout(() => {
          done.value = false;
          navigateTo("/premisions");
        }, 3000);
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
// !** get user  ** ! //
const get_user = async () => {
  try {
    const { data } = await axios.get(
      `company/role-details?id=${route.params.id}`,
      {
        headers: { Authorization: `Bearer ${token.value}` },
      }
    );
    user.value = data.data.role;
    name.value = user.value.name;
    phone.value = user.value.phone;

    roles.value.forEach((element) => {
      if (element.role == user.value.roles) {
        role.value.push(element.id);
        console.log(role.value);
      }
    });
  } catch (error) {
    errorToast(error);
  } finally {
    loading.value = false;
  }
};
// watch(
//   () => role.value,
//   (newVal) => {
//     role.value.push(...newVal);
//   }
// );
watch(
  () => selectedCountry.value,
  (newVal) => {
    selectedCountry.value = newVal;
  }
);
watch(
  () => role.value,
  (newVal) => {
    console.log(role.value);
  }
);
// !** mounted ** ! //
onMounted(async () => {
  getRoles();
  if (!roles_loading.value) {
    roles.value = roles.value;
  }
  await getCountries();
  if (!countries_loading.value) {
    countries.value = countries.value;
    selectedCountry.value = countries.value[0];
    console.log(countries.value);
  }
  get_user();

});
</script>
