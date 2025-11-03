<template>
   <main>
    <financial_transactions_tabs />
    <financial_transactions_content_due v-if="settlement == 'Due'"  />
    <financial_transactions_content_main v-if="settlement == 'new_settlement' || settlement == 'completed_settlement'"  />


   </main>
</template>

<script setup>
// !** data ** ! //
const gstore = useGlobalStore();
const { settlement } = storeToRefs(gstore);
</script>