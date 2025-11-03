<template>
    <ui_container>
      <ui_space>
        <div class="row">
          <div class="col-lg-8 col-md-10 ">
            <div class="flex_between">
              <ui_main_title> الصلاحيات </ui_main_title>
              <NuxtLink
                class="contain_order_icon_modal cursor-pointer mb-3"
                to="premisions/add"
              >
                <img
                  src="@/assets/images/plus.svg"
                  alt="order_icon"
                  class="order_icon_modal"
                />
              </NuxtLink>
            </div>
            <premisions_show  />
          </div>
        </div>
      </ui_space>
    </ui_container>
</template>
