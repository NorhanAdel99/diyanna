<template>
  <nuxt_link class="order_card mb-4" :to="`/orders/${order.id}`">
    <div class="flex_between flex-wrap mb-3 gap-3">
      <div>
        <div class="text-muted mb-2">
          <img
            alt="img"
            title="img"
            loading="lazy"
            class="img_icon"
            src="../../assets/images/user.svg"
          />
          <span class="text-muted"> اسم العميل </span>
        </div>
        <div class="f-15 m-start-20">
          {{ order.user_name }}
        </div>
      </div>
      <div>
        <div class="text-muted mb-2">
          <img
            alt="img"
            title="img"
            loading="lazy"
            class="img_icon"
            src="../../assets/images/document-copy.svg"
          />
          <span class="text-muted"> رقم الطلب </span>
        </div>
        <div class="f-15 m-start-20">{{ order.id }}</div>
      </div>
      <div>
        <div class="text-muted mb-2">
          <img
            alt="img"
            title="img"
            loading="lazy"
            class="img_icon"
            src="../../assets/images/user.svg"
          />
          <span class="text-muted"> نوع مقدم الخدمة </span>
        </div>
        <div
                class="f-15 m-start-20 "
                v-if="order.provider_type === 'company'"
              >
                شركة
              </div>
              <div
                class="f-15 m-start-20"
                v-if="(order.provider_type === 'member')"
              >
                فرد
              </div>
              <div
                class="f-15 m-start-20 "
                v-if="(order.provider_type === 'both')"
              >
                شركة وفرد
              </div>
      </div>
    </div>
    <div class="flex_between flex-wrap gap-3">
      <div>
        <div class="text-muted mb-2">
          <img
            alt="img"
            title="img"
            loading="lazy"
            src="../../assets/images/document-copy.svg"
          />
          <span class="text-muted"> القسم الرئيسي</span>
        </div>
        <div class="f-15 m-start-20">{{ order.category }}</div>
      </div>
      <div>
        <div class="text-muted mb-2">
          <img
            alt="img"
            title="img"
            loading="lazy"
            class="img_icon"
            src="../../assets/images/document-copy.svg"
          />
          <span class="text-muted"> حالة الطلب</span>
        </div>

        <div class="f-15 m-start-20">
          <span v-if="order.status === 'pending'"> جديد </span>
          <span v-if="order.status === 'intransit'">
            وافق العميل علي الطلب
          </span>
          <span v-if="order.status === 'start_delivering'">
            تم بدء التوصيل
          </span>
          <span v-if="order.status === 'delivered'"> تم التوصيل </span>
          <span v-if="order.status === 'provider_finished'">
            قام مقدم الخدمة بانهاء الطلب 
          </span>
          <span v-if="order.status === 'finished'">
            أكد العميل انهاء الطلب
          </span>
          <span v-if="order.status === 'canceled'">
            قام العميل بالغاء الطلب
          </span>
        </div>
      </div>
      <div></div>
      <div></div>
    </div>
  </nuxt_link>
</template>
<style lang="scss">
.img_icon {
  width: 20px;
  height: 20px;
  margin-inline-end: 5px;
}
</style>
<script setup>
const props = defineProps({
  order: {
    type: Object,
    required: true,
  },
});
const gstore = useGlobalStore();
const route = useRoute();

onMounted(() => {
  gstore.set_page_name(route.path);
});
</script>
