<template>
  <Main>
    <client-only>
      <GoogleMap
        :apiKey="'AIzaSyDFokZIZ0KMA-BqAP-rgS8WPjxggQukopw'"
        :center="{ lat, lng }"
        style="width: 100%; height: 100%"
        language="ar"
        :autocomplete="false"
        @change-address="changeAddress"
        height="100vh"
      >
        <GoogleMarker
          :position="{ lat, lng }"
          :draggable="true"
          @dragend="onMarkerDrag"
        />
      </GoogleMap>
      <div class="fixed_btn">
        <ui_btn type="button" class="main_btn btn w-50" @click="updateLocation">
          تأكيد
        </ui_btn>
      </div>
      <Dialog
        v-model:visible="done"
        class="custom_modal_class"
        modal
        :style="{ width: '30rem' }"
      >
        <img src="@/assets/images/done.gif" alt="done" class="done_gif" />
        <p class="dialog_text">تم الارسال بنجاح بالنتظار الموافقه من الاداره</p>
      </Dialog>
    </client-only>
  </Main>
</template>
<script setup>
// import GoogleMap from "vue-google-maps-ui";
const GoogleMap = defineAsyncComponent(() => import("vue-google-maps-ui"));
definePageMeta({
  layout: "false",
  ssr: "false",
});
const key = ref("AIzaSyBSMZUhrw8kk-mZ72rMbVvn574xt-NVlxg");
const done = ref(false);
const Lat = ref(null);
const Lng = ref(null);
const location = ref(null);
const axios = useApi();
const { token } = storeToRefs(useAuthStore());
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { successToast, errorToast } = toastMsg();
// ************** methods   ******************/
// choose location on map
const changeAddress = (evt) => {
  location.value = evt.address;
  Lat.value = evt.info.geometry.location.lat();
  Lng.value = evt.info.geometry.location.lng();
};
const updateLocation = async () => {
  const fd = new FormData();
  fd.append("address", location.value);
  fd.append("long", Lng.value || "40.86868");
  fd.append("lat", Lat.value || "24.8695689");
  try {
    const res = await axios.post("update-location", fd, config);
    let status = res.data.key;
    let msg = res.data.msg;
    let data = res.data.data;
    if (status == "success") {
      done.value = true;
      setTimeout(() => {
        done.value = false;
        navigateTo("/auth/login");
      }, 3000);
    } else {
      errorToast(msg);
      navigateTo("/auth/login");
    }
  } catch (err) {
    return { status: "error", msg: err, data: null };
  }
};
</script>
<style lang="scss">
.fixed_btn {
  position: fixed;
  bottom: 10px;
  z-index: 1000;
  /* margin: auto; */
  left: 50%;
  transform: translateX(-50%);
  width: 100%;

  button {
    margin: auto;
  }
}
</style>
