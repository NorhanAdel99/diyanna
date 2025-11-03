<template>
  <ui_container>
    <ui_space>
      <!-- <ui_main_title> عرض سعر </ui_main_title> -->
      <div class="row justify-content-center">
        <div class="col-lg-8 col-md-10">
          <h6 class="mb-3 font-bold">الاشعارات</h6>
          <div
            class="flex_end text-danger font-bold text-underline mb-3 cursor-pointer"
            @click="delete_all_notification"
            v-if="notifications?.length > 0"
          >
            حذف الكل
          </div>
          <div v-if="loading">
            <div
              class="contain_notification p-2 flex_between mb-3"
              v-for="i in 3"
              :key="i"
            >
              <div class="d-flex gap-2 align-items-center">
                <skeleton
                  width="3rem"
                  height="3rem"
                  class="mb-3"
                  shape="circle"
                />
                <div>
                  <skeleton width="100%" height="20px" class="mb-3" />
                  <skeleton width="20rem" height="10px" />
                </div>
              </div>
              <skeleton width="1.5rem" height="2rem" class="rounded-2" />
            </div>
          </div>

          <div v-if="!loading && notifications.length > 0">
            <div
           
              v-for="notification in notifications"
              :key="notification.id"
              @click="route(notification)"
              :class="[
                'contain_notification p-2 flex_between mb-3',
                notification.notification_type.includes('order') ||
                notification.notification_type.includes('offer') ||
                notification.notification_type.includes('user_accepted_invoice') ||

                notification.notification_type.includes('settlement')
                  ? 'cursor-pointer'
                  : '',
              ]"
            >
              <div class="d-flex gap-2 align-items-center">
                <div class="conatin_logo">
                  <img src="@/assets/images/logo.svg" alt="logo" />
                </div>
                <div>
                  <p class="mb-3 content">
                    {{ notification.message }}
                  </p>
                  <div class="text-dark time">
                    {{ notification.created_at }}
                  </div>
                </div>
              </div>
              <img
                v-if="deletingId !== notification.id"
                src="@/assets/images/trash-broken.svg"
                alt="trash"
                class="img_icon"
                @click="delete_single_notification(notification.id)"
              />
              <skeleton v-else width="1.5rem" height="2rem" class="rounded-2" />
            </div>
          </div>
          <div v-if="!loading && notifications.length == 0">
            <shared-no-data> لا يوجد اشعارات </shared-no-data>
          </div>
        </div>
      </div>
    </ui_space>
  </ui_container>
</template>
<script setup>
// !** data ** ! //

const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const notifications = ref([]);
const loading = ref(true);
const deletingId = ref(null);
const { successToast, errorToast } = toastMsg();

// !** methods ** ! //
const get_data = async () => {
  loading.value = true;
  try {
    const { data } = await axios.get("notifications", config);
    if (data.key == "success") {
      notifications.value = data?.data?.notifications;
    }
    loading.value = false;
  } catch (error) {
    console.error(error);
    errorToast("حدث خطأ أثناء جلب البيانات");
    loading.value = false;
  }
};
// delete all notifications
const delete_all_notification = async () => {
  try {
    const res = await axios.delete("delete-notifications", config);
    if (res.data.key == "success") {
      notifications.value = [];
      successToast(res.data.msg);
    }
    loading.value = false;
  } catch (error) {
    loading.value = false;
    errorToast("فشل حذف الإشعارات");
  }
};
// delete single notification
const delete_single_notification = async (id) => {
  try {
    const { data } = await axios.delete(`delete-notification/${id}`, config);
    if (data.key === "success") {
      notifications.value = notifications.value.filter((n) => n.id !== id);
      successToast(data.msg);
    }
  } catch (error) {
    errorToast("فشل حذف الإشعار");
    console.error(error);
  }
};
// الطلبات
// new_order
// user_accepted_offer
// user_rejected_offer
// user_cancel_order
// user_finished_order

// التسويات
// accept_settlement_request
// refuse_settlement_request

const route = (i) => {
 if (i.notification_type.includes("order") || i.notification_type.includes("offer") || i.notification_type == "user_accepted_invoice") {
    navigateTo({
      path: "/orders/" + i.order_id,
    });
  } else if (i.notification_type.includes("settlement")) {
    navigateTo({
      path: "/financial_transactions/" + i.order_id,
    });
  }else if (i.notification_type == "user_rejected_invoice" ||  i.notification_type.includes("admin_notify")  ) {
   return
  }
  
};
// !** mounted ** ! //
onMounted(() => {
  get_data();
});
</script>
<style lang="scss">
.contain_notification {
  border: 0.5px solid #ebebeb;
  border-radius: 17px;
  .content {
    font-weight: 400;
    font-size: 16px;
    line-height: 16px;
    letter-spacing: 0%;
    color: #5e5e5e;
  }
  .time {
    font-weight: 400;
    font-size: 15px;
    line-height: 100%;
    letter-spacing: 0%;
  }
  .img_icon {
    cursor: pointer;
  }
}
.conatin_logo {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  img {
    width: 43px;
  }
}
</style>
