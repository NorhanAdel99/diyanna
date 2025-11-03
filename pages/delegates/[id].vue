<template>
    <ui_container>
      <ui_space>
        <div class="row">
          <div class="col-md-8">
            <div class="flex_between">
              <ui_main_title> تفاصيل المندوب </ui_main_title>
              <div
                class="contain_order_icon_modal cursor-pointer mb-3 cursor-pointer"
                @click="edit_data"
              >
                <img
                  src="@/assets/images/Edit_icon.svg"
                  alt="order_icon"
                  class="order_icon_modal"
                />
              </div>
            </div>
            <delegates_details  />
          </div>
        </div>
      </ui_space>
    </ui_container>
</template>
<script setup>
// !** data ** ! //
const gstore = useGlobalStore();
const { active_data } = storeToRefs(gstore);
const route = useRoute();
const edit_data = () => {
  if(active_data.value == 'personal_data'){
    navigateTo(`/delegates/edit_personal_data/${route.params.id}`)
  }else{
    navigateTo(`/delegates/edit_car_data/${route.params.id}`)
  }
}
</script>
