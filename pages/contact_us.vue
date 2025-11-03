<template>
    <ui_container>
      <ui_space>
        <!-- <ui_main_title> عرض سعر  </ui_main_title> -->
        <div class="row">
          <div class="col-lg-6 col-md-8">
            <div class="shadow rounded-2 p-3">
              <h6 class="mb-3 font-bold text-center">أتصل بنا</h6>
              <h6 class="text-muted text-center">قم بادخال البيانات الاتيه</h6>

              <form @submit.prevent="contact_us">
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
                              :src="slotProps.value.image"
                              style="width: 20px"
                            />
                            <div class="f-10">
                              {{ slotProps.value.key }}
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
                              :src="slotProps.option.image"
                              width="20rem"
                            />
                            <div class="f-10">{{ slotProps.option.key }}</div>
                          </div>
                        </template>
                      </Dropdown>
                    </div>
                  </div>
                </div>
                <div v-if="phoneValidNum" class="error-message">
                  من فضلك ادخل رقم الجوال
                </div>
                <input_main
                  type="text"
                  textarea
                  placeholder="من فضلك ادخل رسالتك"
                  v-model="msg"
                  id="inputId"
                >
                  رسالتك
                </input_main>
                <div v-if="msgValid" class="error-message">
                  من فضلك ادخل نص الرسالة
                </div>

                <ui_btn
                  mode="btn main_btn w-50 lg mx-auto"
                  :disabled="loading_btn"
                  type="submit"
                >
                  ارسال

                  <span
                    class="spinner-border spinner-border-sm ms-2"
                    v-if="loading_btn"
                    role="status"
                    aria-hidden="true"
                  ></span>
                </ui_btn>
              </form>
            </div>
          </div>
        </div>
      </ui_space>
    </ui_container>
</template>
<script setup>
import img from "~/assets/images/saudi.svg";

// !** data ** ! //

const axios = useApi();
const name = ref("");
const phone = ref("");
const msg = ref("");
const loading_btn = ref(false);
const selectedCountry = ref({ key: "+966", image: img });
const countries = ref([
  { key: "+966", image: img },
  { key: "+966", image: img },
]);
const { successToast, errorToast } = toastMsg();

//validation
const phoneValidNum = ref(false);
const nameValid = ref(false);
const msgValid = ref(false);
const allValid = ref();

// !** methods ** ! //
const validateForm = () => {
  // Validate name
  msgValid.value = !msg.value.trim();
  nameValid.value = !name.value.trim();
  const phoneNumber = phone.value.toString();
  phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;

  // Determine overall form validity
  allValid.value = !(nameValid.value || phoneValidNum.value);

  return allValid.value; // Return whether the form is valid
};

const contact_us = () => {
  if (!validateForm()) {
    return;
  }
  loading_btn.value = true;

  axios
    .post("provider/contact-us", {
      name: name.value,
      phone: selectedCountry.value.key + phone.value,
      message: msg.value,
    })
    .then((res) => {
      if (res.data.key === "success") {
        successToast(res.data.msg);
        phone.value = "";
        name.value = "";
        msg.value = "";
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      errorToast(err);
    });
  loading_btn.value = false;
};
</script>
<style >
textarea.form-control {
  min-height: 100px;
  height: 100%;
}
</style>