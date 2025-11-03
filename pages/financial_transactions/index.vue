<template>
    <ui_container>
      <ui_space>
        <ui_main_title> المعاملات المالية </ui_main_title>
        <financial_transactions_all />
      </ui_space>
    </ui_container>
</template>
<script setup>
// !** data ** ! //
const gstore = useGlobalStore();
const { type } = storeToRefs(gstore);
//  !** methods ** ! //
const get_orders = () => {
  alert(type.value);
};

// !** watch ** ! //
watch(
  () => type.value,
  () => {
    get_orders();
  }
);
</script>
