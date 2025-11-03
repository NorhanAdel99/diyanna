import { storeToRefs } from "pinia";
import { useAuthStore } from "../stores/auth";

export default defineNuxtRouteMiddleware((to, from) => {
  if (process.server) return;

  const store = useAuthStore();
  const gstore = useGlobalStore();
  // const { isLoggedIn, phone } = storeToRefs(store);

  if (store.isLoggedIn == false && !to.path.includes("auth")) {
    // alert("not login");
    return navigateTo("/auth/login");
  }

  if (to.path.includes("auth") && store.isLoggedIn) {
    return navigateTo("/");
  }

  if (!store.phone && !store.isLoggedIn && to.path === "/auth/register") {
    return navigateTo("/auth/login");
  }
  if (
    gstore.page_name !== "price_offer" &&
    to.path.includes("orders/delegates")
  ) {
    return navigateTo("/");
  }
});
