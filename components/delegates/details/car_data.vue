<template>
  <div class="animate__fadeIn animate__animated">
    <div class="row" v-if="loading">
      <div class="col-lg-12 mb-4">
        <ui_main_card>
         
          <div class="d-flex align-items-center gap-6 flex-wrap">
            <div v-for="i in 4" :key="i">
              <skeleton width="7rem" height="15px" class="mb-3" />
              <skeleton width="6rem" height="15px" />
            </div>
          </div>
        </ui_main_card>
      </div>
      <div class="col-lg-6 col-md-8 mb-4">
        <ui_main_card class="h-100">
          <div class="d-flex align-items-center gap-2">
            <skeleton shape="rectangle" height="6rem" width="10rem" />

            <div>
              <skeleton width="6rem" height="15px" class="mb-3" />
              <skeleton width="10rem" height="15px" />
            </div>
          </div>
        </ui_main_card>
      </div>
    </div>
    <div class="row" v-else>
      <div class="col-sm-12 ">
        <ui_main_card class="mb-4">
          <div class="flex_start gap-4 flex-wrap">
           
            <div>
              <div class="d-flex align-items-center gap-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="../../../assets/images/location.svg"
                />
                <div class="text-muted">السيارة تابعه لقسم</div>
              </div>
              <div class="f-15 m-start-20 font-bold">{{ categoryName }}</div>
            </div>
            <div>
              <div class="d-flex align-items-center gap-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="../../../assets/images/location.svg"
                />
                <div class="text-muted">رقم السيارة</div>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ delegate.car_number }}
              </div>
            </div>
            <div>
              <div class="d-flex align-items-center gap-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="../../../assets/images/location.svg"
                />
                <div class="text-muted">نوع السيارة</div>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ delegate.cartype }}
              </div>
            </div>
            <div>
              <div class="d-flex align-items-center gap-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="../../../assets/images/location.svg"
                />
                <div class="text-muted">موديل السيارة</div>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ delegate.car_model }}
              </div>
            </div>
          </div>
        </ui_main_card>
      </div>
      <div class="col-md-4 mb-4">
        <ui_main_card>
          <div class="text-muted f-15 mb-3">
            <img
              alt="img"
              title="img"
              loading="lazy"
              class="img_icon"
              src="@/assets/images/note-2-bulk.svg"
            />
            <span class="text-muted f-15"> صورة السياره</span>
          </div>
          <div class="d-flex align-items-center gap-3">
            <Image :src="delegate.car_image" alt="Image" width="150" preview />
          </div>
        </ui_main_card>
      </div>
      <div class="col-md-4 mb-4">
        <ui_main_card>
          <div class="text-muted f-15 mb-3">
            <img
              alt="img"
              title="img"
              loading="lazy"
              class="img_icon"
              src="@/assets/images/note-2-bulk.svg"
            />
            <span class="text-muted f-15"> صورة رخصة القيادة </span>
          </div>
          <div class="d-flex align-items-center gap-3">
            <Image :src="delegate.driving_license_image" alt="Image" width="150" preview />
          </div>
        </ui_main_card>
      </div>
      <div class="col-md-4">
        <ui_main_card>
          <div class="text-muted f-15 mb-3">
            <img
              alt="img"
              title="img"
              loading="lazy"
              class="img_icon"
              src="@/assets/images/note-2-bulk.svg"
            />
            <span class="text-muted f-15"> صورة التفويض </span>
          </div>
          <div class="d-flex align-items-center gap-3">
            <Image :src="delegate.mandate_image" alt="Image" width="150" preview />
          </div>
        </ui_main_card>
      </div>
    </div>
  </div>
</template>
<script setup>
// !** imports ** ! //
import img from "@/assets/images/cars.jpg";

// !** props ** ! //
const props = defineProps({
  delegate: {
    type: Object,
    required: true,
  },
  loading: {
    type: Boolean,
    required: true,
  },
});
const { getCategories, categories, categories_loading } = useCategories();
onMounted(async () => {
  await getCategories();
  // if (!categories_loading.value) {
  //   categories.value = categories.value;
  // }
});
const categoryName = computed(() => {
  const category = categories.value.find(
    (el) => el.id === props.delegate.category
  );
  return category ? category.name : "غير معروف"; // Default value if not found
});
</script>
