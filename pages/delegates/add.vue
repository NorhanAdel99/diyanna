<template>
  <ui_container>
    <ui_space>
      <!-- <ui_main_title> عرض سعر  </ui_main_title> -->
      <div class="row">
        <div class="col-md-6">
          <div class="shadow rounded-2 p-3">
            <div class="p-3 overflow-hidden">
              <form @submit.prevent="add_delegate" ref="add_form">
                <!-- main data -->
                <div
                  v-show="activeData == 'main'"
                  class="animate__fadeIn animate__animated"
                >
                  <h6 class="font-bold mb-3 text-center">إضافة مندوب جديد</h6>
                  <p class="text-muted text-center mb-3">
                    قم بإضافة مندوب جديد الآن
                  </p>
                  <input_upload_img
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
                          <font-awesome-icon :icon="['far', 'square']" v-else />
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
                    :modelValue="identifier_img"
                    @removeImage="remove_id"
                    name="identity_image"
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
                    mode="btn main_btn xlg mx-auto p-4   mb-3"
                    type="button"
                    @click="activ_car_data"
                  >
                    <span> التالي </span>
                  </ui_btn>
                </div>
                <!-- sub data  -->
                <div
                  v-show="activeData == 'sub'"
                  class="animate__fadeIn animate__animated"
                >
                  <h6 class="font-bold mb-3 text-center">استكمال البيانات</h6>
                  <p class="text-muted text-center">قم بإضافة بيانات السياره</p>

                  <input_main
                    type="text"
                    placeholder="من فضلك أضف رقم السيارة"
                    v-model="car_number"
                  >
                    رقم السيارة
                  </input_main>
                  
                  <div v-if="car_num_valid" class="error-message">
                    يجب أن يتكون رقم السيارة من 7 خانات تحتوي على  ثلاثة أحرف و أربع أرقام
                  </div>
                  <div class="form-group city">
                    <label class="form-label"> نوع السيارة </label>
                    <Dropdown
                      v-model="selectedCar"
                      variant="filled"
                      :options="cars"
                      optionLabel="name"
                      placeholder="من فضلك أختر  نوع السيارة   "
                      class="w-100 mb-2"
                    />
                  </div>
                  <div v-if="car_model_valid" class="error-message">
                    من فضلك ادخل نوع السيارة
                  </div>
                  <div class="form-group city">
                    <label class="form-label"> موديل السيارة </label>
                    <Dropdown
                      v-model="car_model"
                      variant="filled"
                      optionLabel="name"
                      :options="models"
                      placeholder="من فضلك أختر  موديل السيارة   "
                      class="w-100 mb-2"
                    />
                  </div>
                  <div v-if="car_model_valid" class="error-message">
                    من فضلك ادخل موديل السيارة
                  </div>
                  <!-- صورة السيارة -->
                  <input_upload_img
                    :modelValue="car_image"
                    @removeImage="remove_id"
                    name="car_image"
                    @updateMyImgs="handle_car_image"
                    identifierId="car_image"
                    @update:modelValue="handle_car_image"
                    identifier
                  >
                    صورة السيارة
                  </input_upload_img>
                  <div v-if="car_image_valid" class="error-message">
                    من فضلك ادخل صورة السيارة
                  </div>
                  <!-- رخصة القيادة -->
                  <input_upload_img
                    :modelValue="driving_license"
                    @removeImage="remove_id"
                    name="driving_license_image"
                    @updateMyImgs="handle_driving_license"
                    identifierId="driving_license"
                    @update:modelValue="handle_driving_license"
                    identifier
                  >
                    صورة رخصة القيادة
                  </input_upload_img>
                  <div v-if="driving_license_valid" class="error-message">
                    من فضلك ادخل صورة رخصة القيادة
                  </div>
                  <!-- صورة التفويض -->
                  <input_upload_img
                    :modelValue="delegation_img"
                    @removeImage="remove_id"
                    name="mandate_image"
                    @updateMyImgs="handle_delegation_img"
                    identifierId="delegation_img"
                    @update:modelValue="handle_delegation_img"
                    identifier
                  >
                    صورة التفويض (اختياري )
                  </input_upload_img>
                  <ui_btn
                    mode="btn main_btn xlg mx-auto p-4 mb-3"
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
                </div>
                <div class="flex_center gap-2">
                  <font-awesome-icon
                    :icon="['fas', 'circle']"
                    :class="[
                      'gray cursor-pointer',
                      { main_color: activeData === 'main' },
                    ]"
                      @click="activeData = 'main'"

                  />
                  <font-awesome-icon
                  @click="activeData = 'sub'"

                    :icon="['fas', 'circle']"
                    :class="[
                      'gray cursor-pointer',
                      { main_color: activeData === 'sub' },
                    ]"
                  />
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
        <p class="dialog_text">تم اضافة المندوب بنجاح</p>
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
const activeData = ref("main");
const name = ref("");
const phone = ref("");
const selectedCity = ref({});
const image = ref();
const car_image = ref();
const delegation_img = ref();
const driving_license = ref();
const identity_number = ref("");
const identity_image = ref();
const selectedCountry = ref();
const isActive = ref(false);
const done = ref(false);
const sections = ref([]);
const selectedCar = ref(null);
const cars = ref([]);
const car_model = ref(null);
const models = ref([]);
const car_number = ref("");
const add_form = ref(null);
const loading_btn = ref(false);
//validation
const phoneValidNum = ref(false);
const nameValid = ref(false);
const cityValid = ref(false);
const id_valid = ref(false);
const car_num_valid = ref(false);
const car_image_valid = ref(false);
const car_model_valid = ref(false);
const driving_license_valid = ref(false);
const id_img_valid = ref(false);
const imageValid = ref(false);
const sectionValid = ref(false);
const dialog_done = ref(false);
const allValid = ref();

// !** methods ** ! //
const personal_data_valid = () => {
    // Validate name
    nameValid.value = !name.value.trim();
  const phoneNumber = phone.value.toString();
  phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;

  id_valid.value = !identity_number.value.trim();
  id_img_valid.value = !identity_image.value;

  const identity_number_valid = identity_number.value.toString();
  id_valid.value =
    !/^\d{10,16}$/.test(identity_number_valid) || !identity_number.value;

  cityValid.value =
    !selectedCity.value || Object.keys(selectedCity.value).length === 0;
    imageValid.value = !image.value;

  sectionValid.value = !category.value;
  // Determine overall form validity
  allValid.value = !(
    nameValid.value ||
    phoneValidNum.value ||
    cityValid.value ||
    id_valid.value ||
    id_img_valid.value ||
    imageValid.value ||
    sectionValid.value 
  );

  return allValid.value; // Return whether the form is valid
}
const validateForm = () => {
  // Validate name
  nameValid.value = !name.value.trim();
  const phoneNumber = phone.value.toString();
  phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;

  const regex = /^[A-Za-z\u0621-\u064A]{3}\d{4}$/;
car_num_valid.value = !regex.test(car_number.value);


  id_valid.value = !identity_number.value.trim();
  id_img_valid.value = !identity_image.value;

  const identity_number_valid = identity_number.value.toString();
  id_valid.value =
    !/^\d{10,16}$/.test(identity_number_valid) || !identity_number.value;

  car_model_valid.value =
    !car_model.value || Object.keys(car_model.value).length === 0;
  car_model_valid.value =
    !selectedCar.value || Object.keys(selectedCar.value).length === 0;
  car_image_valid.value = !car_image.value;
  driving_license_valid.value = !driving_license.value;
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
    sectionValid.value ||
    car_num_valid.value ||
    car_image_valid.value ||
    driving_license_valid.value
  );

  return allValid.value; // Return whether the form is valid
};
const add_delegate = () => {
  loading_btn.value = true;
  if (!validateForm()) {
    loading_btn.value = false;
    return;
  }
  const fd = new FormData(add_form.value);
  fd.append("name", name.value);
  // avatar
  fd.append("city_id", selectedCity.value.id);

  fd.append("identity_number", identity_number.value);
  fd.append("car_number", car_number.value);
  fd.append("cartype_id", selectedCar.value.id);
  fd.append("car_model_id", car_model.value.id);
  fd.append("phone", phone.value);
  fd.append("country_key", selectedCountry.value.calling_code);
  fd.append("category_id", category.value);
  axios
    .post("company/add-delegate", fd, config)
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
const setActiveData = (value) => {
  activeData.value = value;
};
const handle_delegation_img = (value) => {
  delegation_img.value = value;
};
const handle_driving_license = (value) => {
  driving_license.value = value;
};
const handle_car_image = (value) => {
  car_image.value = value;
};
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const handle_update_id = (newImageUrl) => {
  identity_image.value = newImageUrl;
};
// !** نوع السياره ** ! //
const get_cars = () => {
  axios.get("car-types").then((res) => {
    if (res.data.key == "success") {
      cars.value = res.data.data;
    }
  });
};
// !** موديل السياره ** ! //
const cars_models = () => {
  axios.get("car-models").then((res) => {
    if (res.data.key == "success") {
      models.value = res.data.data;
    }
  });
};
const activ_car_data = () => {
  if (!personal_data_valid()) {
    loading_btn.value = false;
    return;
  }
  activeData.value = 'sub'

}
// !** onMounted ** ! //
onMounted(async () => {
  // !** الاقسام ** ! //
  await getCategories();
  if (!categories_loading.value) {
    categories.value = categories.value;
  }
  // !** كود الدول ** ! //

  await getCountries();
  if (!countries_loading.value) {
    countries.value = countries.value;
    selectedCountry.value = countries.value[0];
  }
  // !**  المدن ** ! //

  await getCities();
  if (!cities_loading.value) {
    cities.value = cities.value;
  }
  // !** نوع السياره ** ! //
  get_cars();

  // !** موديل السياره ** ! //
  cars_models();
});
</script>
