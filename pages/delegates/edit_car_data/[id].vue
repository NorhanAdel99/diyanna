<template>
  <ui_container>
    <ui_space>
      <div class="row">
        <div class="col-lg-6 col-md-8">
          <div class="shadow rounded-2 p-3">
            <div class="p-3 overflow-hidden">
              <form @submit.prevent="edit_delegate_car_data" ref="add_form">
                <!-- main data -->
                <div class="animate__fadeIn animate__animated">
                  <h6 class="font-bold mb-3 text-center">
                    تعديل بيانات السيارة
                  </h6>
                  <p class="text-muted text-center mb-3">
                    قم بتعديل بيانات السيارة
                  </p>

                  <input_main
                    type="text"
                    placeholder="من فضلك أضف رقم السيارة"
                    v-model="car_number"
                  >
                    رقم السيارة
                  </input_main>
                  <div v-if="car_num_valid" class="error-message">
                    من فضلك ادخل رقم السيارة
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
                    :newImage="car_image"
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
                    :newImage="driving_license"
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
                    :newImage="delegation_img"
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
        <p class="dialog_text">تم تعديل بيانات السيارة بنجاح</p>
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

const car_image = ref();
const delegation_img = ref();
const driving_license = ref();
const selectedCar = ref({});
const cars = ref([]);
const car_model = ref(null);
const models = ref([]);
const car_number = ref("");
const route = useRoute();
const add_form = ref(null);
const loading_btn = ref(false);
const loading = ref(true);
const delegate = ref({});
//validation
const car_num_valid = ref(false);
const car_image_valid = ref(false);
const car_model_valid = ref(false);
const driving_license_valid = ref(false);

const sectionValid = ref(false);
const dialog_done = ref(false);
const allValid = ref();

// !** methods ** ! //
const validateForm = () => {
  // Validate name
  car_num_valid.value = !car_number.value;

  car_model_valid.value =
    !car_model.value || Object.keys(car_model.value).length === 0;
  car_model_valid.value =
    !selectedCar.value || Object.keys(selectedCar.value).length === 0;
  car_image_valid.value = !car_image.value;
  driving_license_valid.value = !driving_license.value;

  // Determine overall form validity
  allValid.value = !(
    car_model_valid.value ||
    sectionValid.value ||
    car_image_valid.value ||
    driving_license_valid.value
  );

  return allValid.value; // Return whether the form is valid
};
const get_delegate_details = async () => {
  loading.value = true;
  const res = await axios.get(
    `company/delegate-details?delegate_id=${route.params.id}`,
    config
  );
  if (res.data.key == "success") {
    delegate.value = res.data.data.delegate;
    car_number.value = delegate.value.car_number;

    if (cars.value.length > 0) {
      cars.value.forEach((car) => {
        if (car.name == delegate.value.cartype) {
          selectedCar.value = car;
        }
      });
    }
    if (models.value.length > 0) {
      models.value.forEach((model) => {
        if (model.name == delegate.value.car_model) {
          car_model.value = model;
        }
      });
    }
    car_image.value = delegate.value.car_image;
    driving_license.value = delegate.value.driving_license_image;
    delegation_img.value = delegate.value.mandate_image;
  } else {
    errorToast(res.data.msg);
  }
  loading.value = false;
};
const edit_delegate_car_data = () => {
  loading_btn.value = true;
  if (!validateForm()) {
    loading_btn.value = false;
    return;
  }
  const fd = new FormData(add_form.value);

  fd.append("car_number", car_number.value);
  fd.append("cartype_id", selectedCar.value.id);
  fd.append("car_model_id", car_model.value.id);
  fd.append("delegate_id", route.params.id);

  axios
    .post("company/update-delegate-car", fd, config)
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
const handle_delegation_img = (value) => {
  delegation_img.value = value;
};
const handle_driving_license = (value) => {
  driving_license.value = value;
};
const handle_car_image = (value) => {
  car_image.value = value;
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

// !** onMounted ** ! //
onMounted(async () => {
  // !** نوع السياره ** ! //
  await get_cars();

  // !** موديل السياره ** ! //
  await cars_models();

  // !** بينات المندوب  ** ! //
  await get_delegate_details();
});
</script>
