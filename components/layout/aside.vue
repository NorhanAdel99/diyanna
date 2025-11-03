<template>
  <div
    v-if="profile"
    class="side_menu animate__animated"
    v-show="!isMenuActive"
    :class="[
      { side_menu_active: isMenuActive },
      { animate__fadeInRight: !isMenuActive },
      { animate__fadeOutRight: isMenuActive },
    ]"
  >
    <font-awesome-icon
      :icon="['fas', 'xmark']"
      class="main-color text-left close_menu_icon"
      @click="toggleSideMenu"
    />
    <NuxtLink class="contain_dashboard_logo text-center mb-3" to="/">
      <img
        src="../../assets/images/logo.svg"
        alt="logo"
        class="logo_dashboard"
        loading="lazy"
      />
    </NuxtLink>
    <ul class="side_menu_ul">
      <li
        class="about_section"
        v-if="
          (profile &&
            profile.acc_type === 'company_user' &&
            profile.roles.includes('orders')) ||
          (profile && profile.acc_type === 'company')
        "
      >
        <NuxtLink to="/">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/home.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> الرئيسية </span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li
        class="
         about_section
        "
        v-if="
          (profile &&
            profile.acc_type === 'company_user' &&
            profile.roles.includes('orders')) ||
          (profile && profile.acc_type === 'company')
        "
      >
        <NuxtLink to="/orders" :class=" isActive('orders')
            ? ' router-link-active'
            : ''">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/document-copy.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> طلباتي </span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/premisions" :class=" isActive('premisions')
            ? ' router-link-active'
            : ''">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/document-copy.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> الصلاحيات </span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li
        class="about_section"
        v-if="
          (profile &&
            profile.acc_type === 'company_user' &&
            profile.roles.includes('delegates')) ||
          (profile && profile.acc_type === 'company')
        "
      >
        <NuxtLink to="/delegates/management" :class=" isActive('delegates')
            ? ' router-link-active'
            : ''">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/document-copy.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> المناديب </span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/profile">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/user.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> الملف الشخصي </span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/about_us">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/note-2.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> من نحن </span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/privacy_policy">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/task-square.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> سياسية الخصوصية </span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/terms_and_conditions">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/note-text.png"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> الشروط والأحكام </span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li
        class="about_section"
        v-if="
          (profile &&
            profile.acc_type === 'company_user' &&
            profile.roles.includes('finance')) ||
          (profile && profile.acc_type === 'company')
        "
      >
        <NuxtLink to="/financial_transactions" :class=" isActive('financial_transactions')
            ? ' router-link-active'
            : ''">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/money-change.png"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> المعاملات المالية</span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/settings"  :class=" isActive('settings')
            ? ' router-link-active'
            : ''">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/setting-2.png"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> الاعدادات</span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/contact_us">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/images/call.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> اتصل بنا</span>
          </div>
          <img
            src="@/assets/images/arrow.svg"
            alt="arrow"
            class="arrow"
            loading="lazy"
          />
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/auth/login" @click="logout">
          <div class="d-flex align-items-center gap-2">
            <img
              src="@/assets/images/logout.svg"
              class="contain_icon logout"
              alt="icon"
              loading="lazy"
              title="تسجيل الخروج"
            />
            <span class="text-dark"> تسجيل الخروج </span>
          </div>
        </NuxtLink>
      </li>
    </ul>
  </div>
  <div
    class="nav-overlay cursor-pointer"
    @click="toggleSideMenu"
    :class="{ show: isMenuActive }"
  ></div>
</template>

<script setup>
const isMenuActive = inject("isMenuActive");
const toggleSideMenu = inject("toggleSideMenu");
const store = useAuthStore();
const { successToast, errorToast } = toastMsg();
const { profile } = storeToRefs(store);

const route = useRoute();
const user = ref(null);
const logout = async () => {
  const res = await store.handelLogout();
  if (res.status == "success") {
    successToast(res.msg);
    navigateTo("/auth/login");
  } else {
    errorToast(res.msg);
  }
};
// active link with sub pages 
const isActive = (path) => {
    return route.path.includes(path)
}
// !** watch ** ! //
// watch(route, () => {
//   if (isMenuActive ) {
//     toggleSideMenu();
//   }
// });
</script>