<template>
  <div>
    <ui_main_card class="mb-4" v-if="settlement == 'due'">
      <div class="flex_between">
        <h6 class="settlement_title">
          طلب رقم

          <span class="ms-1"> #{{ order.id }} </span>
        </h6>
        <div class="settlment_sub_title">
          <span>منذ : </span>
          <span>
            {{ order.created_at }}
          </span>
        </div>
      </div>
      <hr class="my-3 p-0" />

      <div class="row">
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">قيمة الطلب</div>
          <div class="settlement_title">{{ order.price }}</div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">العمولة</div>
          <div class="settlement_title">{{ order.app_percentage }}</div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">القيمة المضافة</div>
          <div class="settlement_title">{{ order.added_value }}</div>
        </div>
      </div>

      <hr class="m-0 my-3 p-0" />
      <div class="row">
        <div class="col-md-4" v-if="settlement == 'due'">
          <div class="settlment_sub_title mb-2">الأجمالي</div>
          <div class="settlement_title">{{ order.total_price }}</div>
        </div>
      </div>
    </ui_main_card>

    <ui_main_card class="mb-4" v-if="settlement == 'total'">
      <div class="row" v-if="settlement == 'total'">
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">المبلغ الاجمالي</div>
          <div class="settlement_title">{{ total.total_price }}</div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">أجمالي عمولة التطبيق</div>
          <div class="settlement_title">
            {{ total.total_app_percentage }}
          </div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">أجمالي القيمة المضافة</div>

          <div class="settlement_title">{{ total.added_value }}</div>
        </div>
      </div>
      <hr class="m-0 my-3 p-0" />
      <div class="row">
        <div class="col-md-4" v-if="settlement == 'total'">
          <div class="settlment_sub_title mb-2">المستحق</div>
          <div class="settlement_title">{{ total.due_finance }}</div>
        </div>
      </div>
    </ui_main_card>
    <ui_main_card class="mb-4" v-if="settlement == 'new_and_finished'">
      <div
        class="flex_between"
        v-if="settlement != 'preview' && settlement != 'refused'"
      >
        <h6 class="settlement_title">
          طلب رقم

          <span class="ms-1"> #{{ order.id }} </span>
        </h6>

        <div class="settlment_sub_title">
          <span>منذ : </span>
          <span>
            {{ order.created_at }}
          </span>
        </div>
      </div>
      <hr
        class="my-3 p-0"
        v-if="settlement != 'preview' && settlement != 'refused'"
      />
      <div class="settlement_title">
        {{ order?.desc || "" }}
      </div>

      <div class="row" v-if="settlement == 'due'">
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">قيمة الطلب</div>
          <div class="settlement_title">{{ order.price }}</div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">العمولة</div>
          <div class="settlement_title">{{ order.app_percentage }}</div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">القيمة المضافة</div>
          <div class="settlement_title">{{ order.added_value }}</div>
        </div>
      </div>
      <div class="row" v-if="settlement == 'total'">
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">المبلغ الاجمالي</div>
          <div class="settlement_title">{{ total.total_price }}</div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">أجمالي عمولة التطبيق</div>
          <div class="settlement_title">
            {{ total.total_app_percentage }}
          </div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">أجمالي القيمة المضافة</div>

          <div class="settlement_title">{{ total.added_value }}</div>
        </div>
      </div>
      <hr
        class="m-0 my-3 p-0"
        v-if="settlement != 'preview' && settlement != 'refused'"
      />

      <div class="flex_between">
        <div>
          <div class="settlment_sub_title mb-2">حالة الطلب</div>

          <div
            :class="
              order.status === 'refused'
                ? 'text-danger settlement_title'
                : 'settlement_title '
            "
            v-if="order.status === 'refused'"
          >
            تم الرفض
          </div>
          <div
            :class="
              order.status === 'accepted'
                ? 'text-success settlement_title'
                : 'settlement_title '
            "
            v-if="order.status === 'accepted'"
          >
            تم القبول
          </div>
          <div class="settlement_title" v-if="order.status === 'pending'">
            طلب جديد
          </div>
        </div>

        <NuxtLink
          :to="`/financial_transactions/${order.id}`"
          class="main_color text_underline f-17"
        >
          عرض المزيد
        </NuxtLink>
      </div>
      <div class="row" v-if="settlement == 'preview'">
        <div class="settlement_title">صورة الحوالة</div>
        <hr class="my-3 p-0" />
        <div class="d-flex align-items-center gap-3">
          <Image :src="img" alt="Image" width="50" preview class="lg" />
        </div>
      </div>
      <div class="row" v-if="settlement == 'refused'">
        <div class="settlement_title">سبب الرفض</div>
        <hr class="my-3 p-0" />
        <div class="settlment_sub_title gap-3">
          {{ order?.refused_reason }}
        </div>
      </div>
    </ui_main_card>
    <ui_main_card class="mb-4" v-if="settlement == 'preview'">
      <div class="settlement_title">
        {{ order?.desc || "" }}
      </div>

      <div class="row" v-if="settlement == 'due'">
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">قيمة الطلب</div>
          <div class="settlement_title">{{ order.price }}</div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">العمولة</div>
          <div class="settlement_title">{{ order.app_percentage }}</div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">القيمة المضافة</div>
          <div class="settlement_title">{{ order.added_value }}</div>
        </div>
      </div>
      <div class="row" v-if="settlement == 'total'">
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">المبلغ الاجمالي</div>
          <div class="settlement_title">{{ total.total_price }}</div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">أجمالي عمولة التطبيق</div>
          <div class="settlement_title">
            {{ total.total_app_percentage }}
          </div>
        </div>
        <div class="col-md-4">
          <div class="settlment_sub_title mb-2">أجمالي القيمة المضافة</div>

          <div class="settlement_title">{{ total.added_value }}</div>
        </div>
      </div>
      <hr
        class="m-0 my-3 p-0"
        v-if="settlement != 'preview' && settlement != 'refused'"
      />

      <div class="flex_between">
        <div>
          <div class="settlment_sub_title mb-2">حالة الطلب</div>

          <div class="settlement_title" v-if="order.status === 'pending'">
            جديد
          </div>
          <div class="settlement_title" v-if="order.status === 'intransit'">
            وافق العميل على عرض السعر
          </div>
          <div class="settlement_title" v-if="order.status === 'delivered'">
            تم التوصيل
          </div>
          <div
            class="settlement_title"
            v-if="order.status === 'provider_finished'"
          >
            قام مقدم الخدمة بانهاء الطلب
          </div>
          <div class="settlement_title" v-if="order.status === 'finished'">
            أكد العميل انهاء الطلب
          </div>
          <div class="settlement_title" v-if="order.status === 'canceled'">
            قام العميل بالغاء الطلب
          </div>
        </div>

        <NuxtLink
          :to="`/financial_transactions/${order.id}`"
          class="main_color text_underline f-17"
        >
          عرض المزيد
        </NuxtLink>
      </div>
      <div class="row" v-if="settlement == 'preview'">
        <div class="settlement_title">صورة الحوالة</div>
        <hr class="my-3 p-0" />
        <div class="d-flex align-items-center gap-3">
          <Image :src="خق" alt="Image" width="50" preview class="lg" />
        </div>
      </div>
 
      <div class="row" v-if="settlement.status == 'refused'">
        <div class="settlement_title">سبب الرفض</div>
        <hr class="my-3 p-0" />
        <div class="settlment_sub_title gap-3">
          {{ order?.refused_reason }}
        </div>
      </div>
    </ui_main_card>
  </div>
</template>
<script setup>
import img from "@/assets/images/cars.jpg";

const props = defineProps({
  settlement: {
    type: String,
    required: true,
    default: "total",
  },
  total: {
    type: Object,
    required: false,
    default: {},
  },
  data: {
    type: Object,
    required: false,
    default: {},
  },
  orders: {
    type: Array,
    required: false,
    default: {},
  },
  order: {
    type: Object,
    required: false,
    default: {},
  },
});
</script>
=