<template>
  <Main>
    <ui_container>
      <ui_space>
        <div class="row">
          <div class="col-lg-6 col-md-8">
            <div class="shadow rounded-2 p-3">
              <div v-if="data_loading">
                <skeleton height="15px" width="140px" class="mb-2 mx-auto" />
                <Skeleton
                  shape="circle"
                  size="7rem"
                  class="mr-2 mx-auto"
                ></Skeleton>
                <div v-for="i in 8" :key="i">
                  <skeleton height="15px" width="140px" class="mb-2" />
                  <skeleton height="50px" width="100%" class="mb-4" />
                </div>
                <skeleton height="15px" width="140px" class="mb-2" />

                <Skeleton
                  height="100px"
                  width="100px"
                  class="mr-2 rounded-2"
                ></Skeleton>
              </div>
              <div class="p-3 overflow-hidden" v-else>
                <form @submit.prevent="edit_profile" ref="edit_form">
                  <!-- main data -->
                  <div class="animate__fadeIn animate__animated">
                    <h5 class="font-bold mb-3 text-center">
                      تعديل بيانات الملف الشخصي
                    </h5>
                    <p class="text-muted text-center mb-3">
                      قم بتعديل بيانات الملف الشخصي
                    </p>
                    <input_upload_img
                      v-if="profile && profile.acc_type === 'company'"
                      :newImage="image"
                      :modelValue="image"
                      @removeImage="removeImage"
                      name="avatar"
                      @updateMyImgs="handleMyImgsUpdate"
                      id="image"
                      @update:modelValue="handleMyImgsUpdate"
                    ></input_upload_img>
                    <div v-if="imageValid" class="error-message">
                      من فضلك ادخل الصورة الشخصية
                    </div>
                    <div
                      class="form-group mb-4"
                      v-if="profile && profile.acc_type === 'company'"
                    >
                      <label class="form-label"> القسم </label>
                      <div class="flex_start flex-wrap gap-2">
                        <div v-for="i in categories" :key="i.id" class="mn-30">
                          <input
                            type="checkbox"
                            class="chechbox_input"
                            :id="'check-' + i.id"
                            v-model="category"
                            :value="i.id"
                            hidden
                          />
                          <label :for="'check-' + i.id" class="check_label">
                            <font-awesome-icon
                              :icon="['far', 'square-check']"
                              v-if="category.includes(i.id)"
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
                      من فضلك اختر قسمًا واحدًا على الأقل
                    </div>
                    <input_main
                      type="text"
                      placeholder="من فضلك ادخل اسم الشركة"
                      v-model="name"
                      id="inputId"
                      edit
                      v-if="profile && profile.acc_type === 'company'"
                    >
                      أسم الشركة
                    </input_main>
                    <input_main
                      type="text"
                      placeholder="من فضلك ادخل اسم الشركة"
                      v-model="name"
                      id="inputId"
                      edit
                      v-else-if="profile && !profile.acc_type === 'company'"
                    >
                      أسم المستخدم
                    </input_main>

                    <div v-if="nameValid" class="error-message">
                      من فضلك ادخل اسم المستخدم
                    </div>
                    <div v-if="profile && profile.acc_type === 'company'">
                      <input_main
                        type="email"
                        placeholder="من فضلك ادخل البريد الالكتروني "
                        v-model="email"
                        id="emailId"
                        edit
                      >
                        البريد الالكتروني
                      </input_main>
                      <div v-if="emailValid" class="error-message">
                        من فضلك اضف البريد الالكتروني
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
                        type="text"
                        placeholder="من فضلك ادخل اسم البنك"
                        v-model="bank_name"
                        id="inputId"
                      >
                        أسم البنك
                      </input_main>
                      <div v-if="bank_name_valid" class="error-message">
                        من فضلك ادخل اسم البنك
                      </div>
                      <input_main
                        type="text"
                        placeholder="من فضلك أضف اسم الحساب البنكي "
                        v-model="account_name"
                        edit
                      >
                        اسم الحساب البنكي
                      </input_main>
                      <div v-if="account_name_valid" class="error-message">
                        من فضلك ادخل اسم الحساب البنكي
                      </div>
                      <input_main
                        type="number"
                        placeholder="من فضلك أضف رقم الحساب البنكي "
                        v-model="account_number"
                        edit
                      >
                        رقم الحساب البنكي
                      </input_main>
                      <div v-if="account_num_valid" class="error-message">
                        من فضلك ادخل رقم الحساب البنكي المكون من 10 : 20 رقم
                      </div>

                      <input_main
                        type="text"
                        placeholder="من فضلك أضف الايبان "
                        v-model="bank_iban_number"
                        edit
                      >
                        رقم الايبان
                      </input_main>
                      <div v-if="iban_valid" class="error-message">
                        صيغة رقم الآيبان غير صحيحة. يجب أن يبدأ بحرفين capital
                        (مثل SA) ويتبعهم 22 رقمًا
                      </div>

                      <input_main
                        type="number"
                        placeholder="من فضلك أضف رقم السجل التجاري "
                        v-model="commercial_id"
                        edit
                      >
                        رقم السجل التجاري
                      </input_main>
                      <div v-if="commercial_id_valid" class="error-message">
                        من فضلك ادخل رقم السجل التجاري المكون من 10 : 16 رقم
                      </div>
                      <input_upload_img
                        :modelValue="commercial_image"
                        :newImage="commercial_image"
                        @removeImage="remove_id"
                        name="commercial_image"
                        @updateMyImgs="handle_update_id"
                        identifierId="identifier"
                        @update:modelValue="handle_update_id"
                        identifier
                      >
                        صورة السجل التجاري
                      </input_upload_img>
                      <div v-if="commercial_image_valid" class="error-message">
                        من فضلك ادخل صورة السجل التجاري
                      </div>
                    </div>

                    <ui_btn
                      mode="btn main_btn xlg mx-auto p-4   mb-3"
                      type="submit"
                      :disabled="loading_btn"
                    >
                      <span> حفظ التغييرات </span>
                      <span
                        class="spinner-border spinner-border-sm ms-2"
                        v-if="loading_btn"
                        role="status"
                        aria-hidden="true"
                      ></span>
                    </ui_btn>
                  </div>
                </form>
                <Dialog
                  v-model:visible="done"
                  class="custom_modal_class"
                  modal
                  :style="{ width: '30rem' }"
                >
                  <img
                    src="@/assets/images/done.gif"
                    alt="done"
                    class="done_gif"
                  />
                  <p class="dialog_text">
                    تم الارسال بنجاح بالنتظار الموافقه من الاداره
                  </p>
                </Dialog>
              </div>
            </div>
          </div>
        </div>
      </ui_space>
    </ui_container>
  </Main>
</template>
<script setup>
// !** data **! //
const store = useAuthStore();
const axios = useApi();
const name = ref("");
const email = ref("");
const selectedCity = ref({});
const image = ref(null);
const commercial_image = ref();
const account_name = ref("");
const account_number = ref("");
const bank_iban_number = ref("");
const commercial_id = ref("");
const bank_name = ref("");
const category = ref([]); // Track selected checkboxes
const edit_form = ref(null);
const loading_btn = ref(false);
const done = ref(false);
const { categories, categories_loading, getCategories } = useCategories();
const { cities, cities_loading, getCities } = useCities();
const { terms, terms_loading, getTerms } = useTerms();
const { data_loading, getProfile, profile } = useProfile();
const { token } = storeToRefs(store);
const { errorToast, successToast } = toastMsg();
//validation
const account_name_valid = ref(false);
const commercial_image_valid = ref(false);
const iban_valid = ref(false);
const account_num_valid = ref(false);
const commercial_id_valid = ref(false);
const emailValid = ref(false);
const nameValid = ref(false);
const cityValid = ref(false);
const imageValid = ref(false);
const bank_name_valid = ref(false);
const sectionValid = ref(false);
const allValid = ref();

// !** methods ** ! //
const validateForm = () => {
  // Validate name
  imageValid.value = !image.value;
  commercial_image_valid.value = !commercial_image.value;
  nameValid.value = !name.value.trim();
  account_name_valid.value = !account_name.value.trim();
  const account_num = account_number.value.toString();
  account_num_valid.value =
    !/^\d{10,20}$/.test(account_num) || !account_number.value;
  const iban_number = bank_iban_number.value.toString().toUpperCase();
  iban_valid.value =
    !/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban_number) ||
    !bank_iban_number.value;

  const commercial_number = commercial_id.value.toString();
  commercial_id_valid.value =
    !/^\d{10,16}$/.test(commercial_number) || !commercial_id.value;
  emailValid.value = !email.value.trim();
  // sectionValid.value =
  if (category.value.length === 0) {
    sectionValid.value = true;
  } else {
    sectionValid.value = false;
  }
  cityValid.value =
    !selectedCity.value || Object.keys(selectedCity.value).length === 0;
  bank_name_valid.value = !bank_name.value.trim();
  console.log(
    account_num_valid.value,
    iban_valid.value,
    commercial_image_valid.value
  );
  // Determine overall form validity
  allValid.value = !(
    nameValid.value ||
    cityValid.value ||
    account_name_valid.value ||
    account_num_valid.value ||
    commercial_id_valid.value ||
    imageValid.value ||
    emailValid.value ||
    sectionValid.value ||
    commercial_image_valid.value ||
    account_num_valid.value ||
    iban_valid.value
  );

  return allValid.value;
};
const edit_profile = () => {
  loading_btn.value = true;
  if (profile.value.acc_type === "company") {
    if (!validateForm()) {
      loading_btn.value = false;
      return;
    }
  }
  let fd = new FormData();

  if (profile.value.acc_type === "company") {
    fd = new FormData(edit_form.value);
    fd.append("account_name", account_name.value);
    fd.append("account_number", account_number.value);
    fd.append("bank_iban_number", bank_iban_number.value);
    fd.append("commercial_id", commercial_id.value);
    fd.append("bank_name", bank_name.value);
    fd.append("categories", JSON.stringify(category.value));
    fd.append("email", email.value);
    fd.append("city_id", selectedCity.value.id);
  }
  // Common fields for both cases
  fd.append("name", name.value);

  axios
    .post("company/profile/update", fd, {
      headers: { Authorization: `Bearer ${token.value}` },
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
// !** images update  ** ! //
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const handle_update_id = (newImage) => {
  commercial_image.value = newImage;
};
watch(image, (newValue) => {
  handleMyImgsUpdate(newValue);
  image.value = newValue;
});
watch(commercial_image, (newValue) => {
  handle_update_id(newValue);
  commercial_image.value = newValue;
});
// !** mounted ** ! //
onMounted(async () => {
  await getCategories();
  if (!categories_loading.value) {
    categories.value = categories.value;
  }
  await getCities();
  if (!cities_loading.value) {
    cities.value = cities.value;
  }
  await getTerms();
  if (!terms_loading.value) {
    terms.value = terms.value;
  }
  await getProfile();
  if (!data_loading.value) {
    profile.value = profile.value;
  }
  if (profile.value && categories.value) {
    image.value = profile.value.avatar;
    account_name.value = profile.value.account_name;
    name.value = profile.value.name;
    email.value = profile.value.email;
    selectedCity.value = profile.value.city;
    commercial_image.value = profile.value.commercial_image;
    account_number.value = profile.value.account_number;
    bank_iban_number.value = profile.value.bank_iban_number;
    commercial_id.value = profile.value.commercial_id;
    bank_name.value = profile.value.bank_name;
    if (profile.value?.categories_details?.length) {
      category.value = profile.value.categories_details.map((cat) => cat.id);
    }
 
  }
});
</script>
