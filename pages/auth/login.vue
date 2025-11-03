<template>
    <ui-auth-container auth>
      <ui_auth_title
        class="mb-4 animate__fadeIn animate__animated"
        v-if="register"
      >
        <template #title> إنشاء حساب جديد </template>
        <template #sub_title>
          قم بإضافة البيانات الآتية حتى تتمكن من إنشاء الحساب
        </template>
      </ui_auth_title>
      <ui_auth_title class="mb-4 animate__fadeIn animate__animated" v-else>
        <template #title> تسجيل الدخول </template>
        <template #sub_title>
          قم بإضافة البيانات الآتية حتى تتمكن من تسجيل الدخول
        </template>
      </ui_auth_title>
      <form @submit.prevent="login" ref="loginForm" class="">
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
                    <div class="f-10">{{ slotProps.option.calling_code }}</div>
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
        <div
          class="f-15 text-center d-flex justify-content-center gap-1"
          v-if="!register"
        >
          <span class="gray"> ليس لديك حساب ؟ </span>
          <div
            @click="new_register"
            class="main_color text-underline cursor-pointer"
          >
            تسجيل جديد
          </div>
        </div>
        <div
          class="f-15 text-center d-flex justify-content-center gap-1"
          v-else
        >
          <span class="gray"> لديك حساب ؟ </span>
          <div
            @click="new_register"
            class="main_color text-underline cursor-pointer"
          >
            تسجيل دخول
          </div>
        </div>

        <home_instalBtn main />
      </form>
    </ui-auth-container>
</template>
<script setup>
definePageMeta({
  layout: "auth",
});

/* !** DATA **! */
const selectedCountry = ref();
const isActive = ref(false);
const phone = ref("");
const phoneValidNum = ref(false);
const allValid = ref();
const register = ref(false);
const loading_btn = ref(false);
const { countries, countries_loading, getCountries } = useCountries();
const { successToast, errorToast } = toastMsg();
const store = useAuthStore();

/* !****************************************** Methods ******************************************! */
/* ✨✨ validate ✨✨ */
const validateForm = () => {
  const phoneNumber = phone.value.toString();
  phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;
  allValid.value = !phoneValidNum.value;
  return allValid.value; // Return whether the form is valid
};
/* ✨✨ login ✨✨ */
const login = async () => {
  loading_btn.value = true;
  if (!validateForm()) {
    loading_btn.value = false;
    return;
  }
  const fd = new FormData();
  fd.append("country_key", selectedCountry.value.calling_code);
  fd.append("device_id", "2222222222");
  fd.append("device_type", "android");
  fd.append("type", "company");
  fd.append("phone", phone.value);
  const isRegister = register.value;
  const res = await store.handellogin(fd, isRegister);

  if (res.status === "success") {
    console.log();
    if (!isRegister) {
      if (res.data.user.is_approved == "accept") {
        if(res.data.token){
          useRouter().push({ path: "/auth/otp" });
        }
        successToast("تم الارسال بنجاح");
      } else if (res.data.user.completed_info == false) {
        if(res.data.token){
          useRouter().push({ path: "/auth/otp" });
        }
        successToast("تم الارسال بنجاح");
      } else if (res.data.user.is_approved == "pending") {
        errorToast("بانتظار الموافقه من الادارة");
      } else if (res.data.user.is_approved == "refused") {
        errorToast("تم رفض الطلب من الادارة");
      }else{
        errorToast(res.data.msg);
      }
    } else {
      if (res.status == "success") {
        useRouter().push({ path: "/auth/otp" });
        successToast("تم الارسال بنجاح");
      } else {
        errorToast(res.data.msg);
      }
    }
  } else {
    errorToast(res.msg);
  }

  loading_btn.value = false;
};

const new_register = async () => {
  register.value = !register.value;
};
/* !****************************************** Mounted ******************************************! */

onMounted(async () => {
  await getCountries();
  if (!countries_loading.value) {
    countries.value = countries.value;
    selectedCountry.value = countries.value[0];
  }
});
watch(
  () => phone.value,
  (newVal) => {
    if (newVal && newVal.toString().length >= 9) {
      validateForm();
    }
  }
);
</script>
