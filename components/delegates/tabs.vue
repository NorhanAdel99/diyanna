<template>
    <div class="contain_tabs flex_center mb-4 gap-3">
      <div :class="active_data == 'personal_data' ? 'tab active' : 'tab'" @click="set_active_data('personal_data') ">
        <span class="tab_content">
            البيانات الشخصيه
        </span>
      </div>
      <div :class="active_data == 'car_data' ? 'tab active' : 'tab'"  @click="set_active_data('car_data') ">
        <span class="tab_content">
            بيانات السياره
        </span>
      </div>
    </div>
</template>

<script setup>
// !** props ** ! //
const props = defineProps({

});

// !** data ** ! //
const gstore = useGlobalStore();
const { active_data } = storeToRefs(gstore);


// !** methods ** ! //

// set orders type.
const set_active_data = (value) => {
    gstore.set_active_data(value);
}
</script>

