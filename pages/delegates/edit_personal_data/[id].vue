<template>
    <ui_container>
      <ui_space>
        <div class="row">
          <div class="col-lg-6 col-md-8">
            <div class="shadow rounded-2 p-3">
              <div class="p-3 overflow-hidden">
                <form @submit.prevent="edit_delegate" ref="delegateForm">
                  <!-- main data -->
                  <div class="animate__fadeIn animate__animated">
                    <h6 class="font-bold mb-3 text-center">
                      تعديل بيانات مندوب
                    </h6>
                    <p class="text-muted text-center mb-3">
                      قم بتعديل البيانات الشخصيه للمندوب
                    </p>
                    <input_upload_img
                      :newImage="image"
                      :modelValue="image"
                      @removeImage="removeImage"
                      name="avatar"
                      @updateMyImgs="handleMyImgsUpdate"
                      id="image"
                      @update:modelValue="handleMyImgsUpdate"
                    ></input_upload_img>
                    <div v-if="imageValid" class="error-message">
                      من فضلك ادخل صورة المندوب
                    </div>
                    <div class="form-group mb-4">
                      <label class="form-label"> القسم </label>
                      <div class="flex_start flex-wrap gap-2">
                        <div v-for="i in categories" :key="i.id" class="mn-30">
                          <input
                            type="radio"
                            name="category"
                            class="chechbox_input"
                            :id="'check-' + i.id"
                            v-model="category"
                            :value="i.id"
                            hidden
                          />
                          <label :for="'check-' + i.id" class="check_label">
                            <font-awesome-icon
                              :icon="['far', 'square-check']"
                              v-if="category === i.id"
                            />
                            <font-awesome-icon
                              :icon="['far', 'square']"
                              v-else
                            />
                            <span>{{ i.name }}</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div v-if="sectionValid" class="error-message">
                      من فضلك اختر القسم
                    </div>
                    <input_main
                      type="text"
                      placeholder="من فضلك ادخل اسم المندوب"
                      v-model="name"
                      id="inputId"
                    >
                      أسم المندوب
                    </input_main>
                    <div v-if="nameValid" class="error-message">
                      من فضلك ادخل اسم المندوب
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="phone"> رقم الجوال </label>
                      <div
                        class="with_cun_select"
                        :class="{ active: isActive }"
                      >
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
                    <div class="form-group city">
                      <label class="form-label"> المدينة </label>
                      <Dropdown
                        v-model="selectedCity"
                        variant="filled"
                        :options="cities"
                        optionLabel="name"
                        placeholder="من فضلك أضف المدينة"
                        class="w-100 mb-2"
                      />
                    </div>
                    <div v-if="cityValid" class="error-message">
                      من فضلك ادخل المدينة
                    </div>
                    <input_main
                      type="number"
                      placeholder="من فضلك أضف رقم الهوية"
                      v-model="identity_number"
                    >
                      رقم الهوية
                    </input_main>
                    <div v-if="id_valid" class="error-message">
                      رقم من فضلك ادخل رقم الهوية مكون من 10 :16 رقما
                    </div>
                    <input_upload_img
                      name="identity_image"
                      :newImage="identity_image"
                      :modelValue="identity_image"
                      @removeImage="remove_id"
                      @updateMyImgs="handle_update_id"
                      identifierId="identifier"
                      @update:modelValue="handle_update_id"
                      identifier
                    >
                      صورة الهوية
                    </input_upload_img>
                    <div v-if="id_img_valid" class="error-message">
                      من فضلك ادخل صورة الهوية
                    </div>
                    <ui_btn
                      mode="btn main_btn xlg mx-auto p-4 mb-3"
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
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <Dialog
          v-model:visible="dialog_done"
          class="custom_modal_class"
          modal
          :style="{ width: '30rem' }"
        >
          <img src="@/assets/images/done.gif" alt="done" class="done_gif" />
          <p class="dialog_text">تم تعديل البيانات الشخصيه للمندوب بنجاح</p>
        </Dialog>
      </ui_space>
    </ui_container>
</template>
<script setup>
// !** imports **! //
// !** data **! //
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const { successToast, errorToast } = toastMsg();
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { countries, countries_loading, getCountries } = useCountries();
const { cities, cities_loading, getCities } = useCities();
const { categories, categories_loading, getCategories } = useCategories();
const category = ref(null);
const name = ref("");
const phone = ref("");
const selectedCity = ref({});
const image = ref();
const identity_number = ref("");
const identity_image = ref();
const selectedCountry = ref();
const isActive = ref(false);
const delegateForm = ref(null);
const loading_btn = ref(false);
const delegate = ref({});
const loading = ref(true);
const route = useRoute();
//validation
const phoneValidNum = ref(false);
const nameValid = ref(false);
const cityValid = ref(false);
const id_valid = ref(false);
const id_img_valid = ref(false);
const imageValid = ref(false);
const sectionValid = ref(false);
const dialog_done = ref(false);
const allValid = ref();

// !** methods ** ! //
const validateForm = () => {
  // Validate name
  nameValid.value = !name.value.trim();
  const phoneNumber = phone.value.toString();
  phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;
  id_img_valid.value = !identity_image.value;
  const identity_number_valid = identity_number.value.toString();
  id_valid.value =
    !/^\d{10,16}$/.test(identity_number_valid) || !identity_number.value;
  imageValid.value = !image.value;
  cityValid.value =
    !selectedCity.value || Object.keys(selectedCity.value).length === 0;

  sectionValid.value = !category.value;
  // Determine overall form validity
  allValid.value = !(
    nameValid.value ||
    phoneValidNum.value ||
    cityValid.value ||
    id_valid.value ||
    id_img_valid.value ||
    imageValid.value
  );

  return allValid.value; // Return whether the form is valid
};
const edit_delegate = () => {
  loading_btn.value = true;
  if (!validateForm()) {
    loading_btn.value = false;
    return;
  }
  const fd = new FormData(delegateForm.value);
  fd.append("name", name.value);
  fd.append("city_id", selectedCity.value.id);
  fd.append("identity_number", identity_number.value);
  fd.append("phone", phone.value);
  fd.append("country_key", selectedCountry.value.calling_code);
  fd.append("category_id", category.value);
  fd.append("delegate_id", route.params.id);
  axios
    .post("company/update-delegate", fd, config)
    .then((res) => {
      if (res.data.key == "success") {
        dialog_done.value = true;
        setTimeout(() => {
          dialog_done.value = false;
          navigateTo("/delegates/management");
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
// !**  uplaod images  ** ! //
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};

const handle_update_id = (newImageUrl) => {
  identity_image.value = newImageUrl;
};
// get data
const get_delegate_details = async () => {
  loading.value = true;
  const res = await axios.get(
    `company/delegate-details?delegate_id=${route.params.id}`,
    config
  );
  if (res.data.key == "success") {
    delegate.value = res.data.data.delegate;
    name.value = delegate.value.name;
    phone.value = delegate.value.phone.startsWith("0")
      ? delegate.value.phone.substring(1)
      : delegate.value.phone;
    console.log(phone.value);
    selectedCity.value = delegate.value.city;
    identity_number.value = delegate.value.identity_number;
    category.value = delegate.value.category;
    identity_image.value = delegate.value.identity_image;
    image.value = delegate.value.avatar;
    cities.value.forEach((city) => {
      if (city.name == delegate.value.city) {
        selectedCity.value = city;
      }
    });
  } else {
    errorToast(res.data.msg);
  }
  loading.value = false;
};
watch(image, (newValue) => {
  handleMyImgsUpdate(newValue);
  image.value = newValue;
});
// watch(identity_image, (newValue) => {
//   handle_update_id(newValue);
//   identity_image.value = newValue;
// });
// !** onMounted ** ! //
onMounted(async () => {
  // !** الاقسام ** ! //
  await getCategories();

  // !** كود الدول ** ! //
  await getCountries();

  // !**  المدن ** ! //
  await getCities();

  // !** عرض البيانات ** ! //
  await get_delegate_details();
});
</script>
