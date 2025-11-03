<template>
  <div class="animate__fadeIn animate__animated">
    <div class="row" v-if="loading">
      <div class="col-lg-6 col-md-8 mb-3">
        <ui_main_card >
          <div class="d-flex align-items-center gap-2 mb-3">
            <skeleton shape="circle" size="4rem" />
            <skeleton width="6rem" height="15px" />
          </div>
          <div class="d-flex align-items-center gap-6">
            <div v-for="i in 2" :key="i">
              <skeleton width="7rem" height="15px" class="mb-3" />
              <skeleton width="6rem" height="15px" />
            </div>
          </div>
        </ui_main_card>
      </div>
      <div class="col-lg-6 col-md-8 mb-3">
        <ui_main_card class="h-100">
          <div class="d-flex align-items-center gap-2 ">
            <skeleton shape="rectangle" height="6rem" width="10rem" />

            <div >
              <skeleton width="6rem" height="15px" class="mb-3" />
              <skeleton width="10rem" height="15px"  />

            </div>
          </div>
        </ui_main_card>
      </div>
    </div>
    <div class="row" v-else>
      <div class="col-lg-6 col-md-8 mb-4">
        <ui_main_card class="fixed_height ">
          <div class="d-flex align-items-center gap-2 mb-3">
            <img
              :src="delegate.avatar"
              class="circle_img"
              alt="delegate"
            />
            <div class="f-17"> {{ delegate.name }}</div>
          </div>

          <div class="d-flex align-items-center gap-6">
            <div>
              <div class="d-flex align-items-center gap-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="../../../assets/images/call.svg"
                />
                <div class="text-muted">رقم الجوال</div>
              </div>
              <div class="f-15 m-start-20 font-bold">{{ delegate.phone }}</div>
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
                <div class="text-muted">المدينة</div>
              </div>
              <div class="f-15 m-start-20 font-bold">{{  delegate.city }}</div>
            </div>
          </div>
        </ui_main_card>
      </div>
      <div class="col-lg-6 col-md-8">
        <ui_main_card class="fixed_height">
          <div class="d-flex align-items-center gap-6">
            <div>
              <div class="contain_id_img">
                <img
                 :src="delegate.identity_image"
                  alt="profile"
                  class="id"
                />
              </div>
            </div>
            <div>
              <div class="d-flex align-items-center gap-2 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/note-2-bulk.svg"
                />
                <div class="text-muted">رقم الهوية</div>
              </div>
              <div class="f-15 m-start-20 font-bold">{{ delegate.identity_number }}</div>
            </div>
          </div>
        </ui_main_card>
      </div>
    </div>
  </div>
</template>
<script setup>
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
</script>
