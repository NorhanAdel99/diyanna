<template>
  <Main>
    <ui_container>
      <ui_space>
        <div class="row">
          <div class="col-lg-6 col-md-8">
            <h6 class="p-3 font-bold mb-3">الاعدادات</h6>

            <ui_main_card>
              <NuxtLink
                to="/profile/edit"
                class="settings_link flex_between main_shadow mb-3"
              >
                <div class="flex_start gap-2">
                  <div class="contain_circle_icon">
                    <img
                      src="../../assets/images/user-edit.svg"
                      alt="icon_img"
                      class="icon_img"
                    />
                  </div>
                  <span> تعديل الملف الشخصي </span>
                </div>
                <font-awesome-icon
                  :icon="['fas', 'chevron-left']"
                  class="main_color"
                />
              </NuxtLink>
              <NuxtLink
                to="/settings/change_phone/otp"
                class="settings_link flex_between main_shadow mb-3"
              >
                <div class="flex_start gap-2">
                  <div class="contain_circle_icon">
                    <img
                      src="../../assets/images/call.svg"
                      alt="icon_img"
                      class="icon_img"
                    />
                  </div>
                  <span> تغيير رقم الجوال </span>
                </div>
                <font-awesome-icon
                  :icon="['fas', 'chevron-left']"
                  class="main_color"
                />
              </NuxtLink>
              <div
                @click="delete_account_modal = true"
                class="settings_link flex_start gap-2 delete main_shadow"
              >
                <img
                  src="../../assets/images/trash_white.svg"
                  alt="trash"
                  class="img_icon"
                />
                حذف الحساب
              </div>
            </ui_main_card>
          </div>
        </div>
      </ui_space>
    </ui_container>
  </Main>
  <Dialog
    class="custom_modal_class"
    v-model:visible="delete_account_modal"
    modal
    :style="{ width: '40rem' }"
    :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
  >
    <img
      src="../../assets/images/alert.png"
      class="dialog_img d-block mx-auto mb-1"
      alt=""
    />
    <h6 class="font-bold text-center mb-4">
      هل أنت متأكد من انك تريد حذف الحساب ؟
    </h6>
    <p class="mb-4 dialog_desc">
      سيتم حذف جميع بيانات المستخدم بشكل نهائي ولا يمكن استرجاعها في المستقبل
    </p>
    <div class="d-flex justify-content-center gap-2">
      <ui_btn mode="btn main_btn w-50"  @click="delete_account" >
        نعم
      </ui_btn>
      <ui_btn mode="btn  btn-danger main_btn w-50" @click="delete_account_modal = false">
        لا
      </ui_btn>
    </div>
  </Dialog>
</template>
<script setup>
/*************** DATA **************** */
const delete_account_modal = ref(false);
const store = useAuthStore();
const { successToast, errorToast } = toastMsg();

/*************** Methods **************** */
const delete_account = async () => {
  const res = await store.deleteAccountHandler();
  if (res.status == "success") {
    delete_account_modal.value = false;
    successToast(res.msg);
    navigateTo("/auth/login");
  } else {
    errorToast(res.msg);
  }
  localStorage.clear();
};
/*************** Mounted **************** */
</script>
<style scoped>
.dialog_desc {
  font-weight: 400;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
}
.dialog_img{
  max-width: 200px;
}
</style>
