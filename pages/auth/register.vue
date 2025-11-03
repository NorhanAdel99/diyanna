<template>
  <div>
    <ui-auth-container auth v-if="activeData">
      <ui_auth_title class="mb-4 animate__fadeIn animate__animated">
        <template #title> طلب الانضمام </template>
        <template #sub_title>
          يرجي ادخال بيانات حسابك حتي تستطيع الدخول
        </template>
      </ui_auth_title>
      <div class="p-3 overflow-hidden">
        <form @submit.prevent="register" ref="registerForm">
          <!-- main data -->
          <div class="animate__fadeIn animate__animated">
            <input_upload_img
              :modelValue="image"
              @removeImage="removeImage"
              name="avatar"
              @updateMyImgs="handleMyImgsUpdate"
              id="image"
              @update:modelValue="handleMyImgsUpdate"
            ></input_upload_img>
            <!-- <div v-if="imageValid" class="error-message text-center">
                من فضلك ادخل الصورة الشخصية
              </div> -->
            <div class="form-group mb-4">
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
                    <font-awesome-icon :icon="['far', 'square']" v-else />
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
            >
              أسم الشركة
            </input_main>
            <div v-if="nameValid" class="error-message">
              من فضلك ادخل اسم الشركة
            </div>
            <input_main
              type="email"
              placeholder="من فضلك ادخل البريد الالكتروني "
              v-model="email"
              id="emailId"
            >
              البريد الالكتروني
            </input_main>
            <div v-if="emailValid" class="error-message">
              من فضلك اضف البريد الالكتروني بالصيغه الصحيحه ( مثال :
              example@example.com )
            </div>

            <div class="form-group city">
              <label class="form-label"> المدينة </label>
              <Dropdown
                v-model="selectedCity"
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
            >
              رقم الحساب البنكي
            </input_main>
            <div v-if="account_num_valid" class="error-message">
              من فضلك ادخل رقم الحساب البنكي المكون من 10 : 20 رقم
            </div>

            <input_main
              type="text"
              placeholder="من فضلك أضف رقم الحساب البنكي "
              v-model="bank_iban_number"
            >
              رقم الايبان
            </input_main>
            <div v-if="iban_valid" class="error-message">
              صيغة رقم الآيبان غير صحيحة. يجب أن يبدأ بحرفين capital (مثل SA)
              ويتبعهم 22 رقمًا
            </div>

            <input_main
              type="number"
              placeholder="من فضلك أضف رقم السجل التجاري "
              v-model="commercial_id"
            >
              رقم السجل التجاري
            </input_main>
            <div v-if="commercial_id_valid" class="error-message">
              من فضلك ادخل رقم السجل التجاري المكون من 10 : 16 رقم
            </div>
            <input_upload_img
              :modelValue="commercial_image"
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
            <div class="mb-4">
              <div class="flex_start flex-wrap gap-2">
                <input
                  type="checkbox"
                  class="chechbox_input"
                  id="checked"
                  v-model="checked"
                  :value="i"
                  hidden
                />
                <label for="checked" class="check_label">
                  <font-awesome-icon :icon="['far', 'square-check']" />
                  <font-awesome-icon :icon="['far', 'square']" />
                  <span> برجاء الموافقة علي </span>
                </label>
                <span
                  class="check_label main_color cursor-pointer text-underline"
                  @click="activeData = false"
                >
                  الشروط والأحكام
                </span>
              </div>
            </div>
            <div v-if="checkValid" class="error-message">
              من فضلك قم بالموافقة علي الشروط والأحكام
            </div>
            <ui_btn
              mode="btn main_btn xlg mx-auto p-4   mb-3"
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
            <div class="f-15 text-center">
              <span class="text-muted"> لديك حساب بالفعل ؟ </span>
              <NuxtLink to="/auth/login" class="main_color text_underline">
                تسجيل الدخول
              </NuxtLink>
            </div>
          </div>
        </form>
      </div>
    </ui-auth-container>
    <ui-auth-container auth v-else>
      <div class="contain_arrow" @click="activeData = true">
        <img class="arrow" src="@/assets/images/arr_left.png" alt="arrow" />
      </div>
      <div v-if="terms_loading">
        <skeleton height="10px" width="140px" class="mb-3 mx-auto" />
        <skeleton height="150px" width="150px" class="mb-3 mx-auto" />
        <skeleton
          height="10px"
          width="100%"
          class="mb-3"
          v-for="i in 5"
          :key="i"
        />
      </div>
      <div v-else>
        <h6 class="mb-3 font-bold text-center">الشروط والاحكام</h6>
        <img src="@/assets/images/about.svg" alt="privacy" class="about_img" />
        <p class="about">
          {{ terms }}
        </p>
      </div>
    </ui-auth-container>
  </div>
</template>
<script setup>
definePageMeta({
  layout: "auth",
});
// !** data **! //
const store = useAuthStore();
const activeData = ref(true);
const name = ref("");
const email = ref("");
const selectedCity = ref({});
const image = ref();
const commercial_image = ref();
const account_name = ref("");
const account_number = ref("");
const bank_iban_number = ref("");
const commercial_id = ref("");
const done = ref(false);
const banks = ref([]);
const bank_name = ref("");
const category = ref([]);
const registerForm = ref(null);
const loading_btn = ref(false);
const { categories, categories_loading, getCategories } = useCategories();
const { cities, cities_loading, getCities } = useCities();
const { terms, terms_loading, getTerms } = useTerms();
const { successToast, errorToast } = toastMsg();
//validation
const account_name_valid = ref(false);
const commercial_image_valid = ref(false);
const account_num_valid = ref(false);
const commercial_id_valid = ref(false);
const iban_valid = ref(false);
const emailValid = ref(false);
const nameValid = ref(false);
const cityValid = ref(false);
const imageValid = ref(false);
const bank_name_valid = ref(false);
const sectionValid = ref(false);
const checkValid = ref(false);
const allValid = ref();

// !** methods ** ! //
const validateForm = () => {
  // Validate name
  commercial_image_valid.value = !commercial_image.value;
  // imageValid.value = !image.value;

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
  if (email.value.trim()) {
    // If email is provided, validate it
    emailValid.value = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  } else {
    // If email is empty, it's valid (since it's not required)
    emailValid.value = false;
  }
  // sectionValid.value =
  if (category.value.length === 0) {
    sectionValid.value = true;
  } else {
    sectionValid.value = false;
  }
  cityValid.value =
    !selectedCity.value || Object.keys(selectedCity.value).length === 0;
  bank_name_valid.value = !bank_name.value.trim();
  const checkBox = document.getElementById("checked");
  checkValid.value = !checkBox.checked;
  allValid.value = !(
    (
      nameValid.value ||
      commercial_image_valid.value ||
      cityValid.value ||
      account_name_valid.value ||
      account_num_valid.value ||
      commercial_id_valid.value ||
      emailValid.value ||
      sectionValid.value ||
      checkValid.value ||
      iban_valid.value
    )
    // imageValid.value
  );

  return allValid.value; // Return whether the form is valid
};
const register = async () => {
  loading_btn.value = true;
  if (!validateForm()) {
    loading_btn.value = false;
    return;
  }
  const fd = new FormData(registerForm.value);
  fd.append("name", name.value);
  fd.append("email", email.value);
  fd.append("city_id", selectedCity.value.id);
  fd.append("account_name", account_name.value);
  fd.append("account_number", account_number.value);
  fd.append("bank_iban_number", bank_iban_number.value);
  fd.append("commercial_id", commercial_id.value);
  fd.append("bank_name", bank_name.value);
  fd.append("categories", JSON.stringify(category.value));

  const res = await store.handelRegister(fd);
  console.log(res);
  if (res?.status == "success") {
    successToast("تم الارسال بنجاح ");
    setTimeout(() => {
      navigateTo("/auth/location");
    }, 3000);
  } else {
    errorToast(res.msg);
  }
  loading_btn.value = false;
};
//update image
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const handle_update_id = (newImageUrl) => {
  commercial_image.value = newImageUrl;
};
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
    console.log(terms.value);
  }
});
onUnmounted(() => {
  store.set_phone(null);
});
</script>
