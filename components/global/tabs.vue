<template>
    <div class="contain_tabs flex_center mb-4 gap-3">
      <div :class="(type == 'normal' && orders_type ) || ( status == 'current' && orders_status) ? 'tab active' : 'tab'">
        <span class="tab_content" v-if="orders_type" @click="set_type('normal')"> عادي</span>
        <span class="tab_content" v-if="orders_status" @click="set_status('current')"> حالية</span>
      </div>
      <div :class="(type == 'scehedule' && orders_type) || (status == 'finished' && orders_status) ? 'tab active' : 'tab'" >
        <span class="tab_content" v-if="orders_type" @click="set_type('scehedule')"> مجدولة</span>
        <span class="tab_content" v-if="orders_status" @click="set_status('finished')"> منتهية</span>
      </div>
    </div>
</template>

<script setup>
// !** props ** ! //
const props = defineProps({
    orders_status: {
        type: Boolean,
        required: false
    },
    orders_type: {
        type: Boolean,
        required: false
    }
})

// !** data ** ! //
const gstore = useGlobalStore();
const { type } = storeToRefs(gstore);
const { status } = storeToRefs(gstore);


// !** methods ** ! //

// set orders type
const set_type = (value) => {
  gstore.set_type(value);
}
// set orders status 
const set_status = (value) => {
  gstore.set_status(value);
}
</script>
<style lang="scss">
.contain_tabs {
    .tab{
        cursor: pointer;
        height: 50px;
        width: 220px;
        text-align: center;
        background: white;
        border: 1px solid #3DC4C0;
        color: #3DC4C0;
        transition: all 0.3s ease-in-out;
        font-size: 15px;
        border-radius: 10px;
        &.active , &:hover{
            background: #3DC4C0;
            color: white;
        }

    }
}
.tab_content{
  width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>