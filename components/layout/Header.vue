<template>
  <header class="dashboard_topper bg-wh py-3">
    <div class="container">
      <div class="flex_between">
        <img
          src="../../assets/images/toggle_Side.png"
          alt="toggleSide"
          class="toggle_side_menu"
          loading="lazy"
          @click="toggleSideMenu"
        />
        <NuxtLink to="/notifications" class="contain_notification_icon">
          <img
            src="../../assets/images/notification-bing.png"
            alt=""
            class="notificationIcon"
          />
          <!-- <div v-if="Count > 0">
                <Badge :value="Count" severity="danger" class="icon_count">
                </Badge>
              </div> -->
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { inject } from "vue";
const store = useAuthStore();
const toggleSideMenu = inject("toggleSideMenu");
const route = useRoute();
const Count = computed(() => {
  if (process.client) {
    return store.isCount;
  }
});
const { status } = storeToRefs(store);
const { errorToast } = toastMsg();
watch(
  () => route.path,
  (newPath, oldPath) => {
    store.GetCount();

  if(newPath) {
    if (status.value === "block") {
      errorToast("تم حظرك من قبل الادارة");
      setTimeout(() => {
        store.resetUser();
      }, 1000);
    }else if (status.value === "active") {
      return
    }
    else if(status.value  === ""){
      errorToast("تم حذف حسابك من قبل الادارة");
      store.resetUser();
      
    }
  }
  }
);
onMounted(() => {
  store.GetCount();
});
</script>
