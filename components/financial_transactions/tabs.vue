<template>
    <div class="contain_tabs flex_between mb-5 gap-2">
      <div
        :class="settlement == 'Due' ? 'tab lg active' : 'tab lg'"
        @click="set_settlement('Due')"
      >
        <span class="tab_content"> المستحقة </span>
      </div>
      <div
        :class="settlement == 'new_settlement' ? 'tab lg active' : 'tab lg'"
        @click="set_settlement('new_settlement')"
      >
        <span class="tab_content"> تسوية جديدة </span>
      </div>
      <div
        :class="
          settlement == 'completed_settlement' ? 'tab lg active' : 'tab lg'
        "
        @click="set_settlement('completed_settlement')"
      >
        <span class="tab_content"> تسوية منتهية </span>
      </div>
    </div>
</template>

<script setup>
// !** props ** ! //
const props = defineProps({});

// !** data ** ! //
const gstore = useGlobalStore();
const { settlement } = storeToRefs(gstore);

// !** methods ** ! //

// set orders type.
const set_settlement = (value) => {
  gstore.set_settlement(value);

};
</script>
