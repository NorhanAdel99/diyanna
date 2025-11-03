<template>
  <div>
    <div class="row" v-if="loading">
      <div class="col-sm-6" v-for="i in 6" :key="i">
      </div>
      </div>
    <div class="row" v-else>
      <div class="col-sm-6" v-for="delegate in delegates" :key="delegate.id">
        <sharedIdCard :user="delegate" type="delegate"   @delegateDeleted="fetchDelegates"></sharedIdCard>
      </div>
    </div>
    <div v-if="!loading && delegates.length == 0">
        <shared_no_data>
          لا يوجد مناديب  
        </shared_no_data>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  management: {
    type: Boolean,
    required: false,
  },
  delegates: {
    type: Array,
    required: false,
  },
  loading:{
    type: Boolean,
    required: false
  }
});
const emit = defineEmits(["get_delegates"]);
onMounted(async () => {
  console.log(props.delegates , 'd');
});  
const fetchDelegates = async () => {
setTimeout(() => {
  emit("get_delegates");
  
},3000)
}
</script>
