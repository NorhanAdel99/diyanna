<template>
  <div>
    <div v-if="loading">
      <div class="flex_between flex-wrap">
        <Skeleton width="10rem" height="1.5rem" class="mb-4"></Skeleton>
        <Skeleton
          width="3rem"
          height="3rem"
          class="mb-4"
          shape="circle"
        ></Skeleton>
      </div>
      <Skeleton width="100%" class="mb-4" height="2rem"></Skeleton>
      <div class="order_card mb-4">
        <div class="flex_start flex-wrap mb-3 gap-3">
          <div v-for="i in 14" :key="i">
            <div class="d-flex gap-3 mb-2">
              <Skeleton width="1rem" hight="1rem"></Skeleton>
              <Skeleton width="5rem" hight="1rem"></Skeleton>
            </div>
            <Skeleton width="6rem" hight="1rem"></Skeleton>
          </div>
        </div>
      </div>
      <div class="order_card mb-4" v-for="i in 3" :key="i">
        <div>
          <div class="d-flex gap-3 mb-3">
            <Skeleton width="1rem" hight="1rem"></Skeleton>
            <Skeleton width="5rem" hight="1rem"></Skeleton>
          </div>
          <Skeleton width="6rem" hight="1rem"></Skeleton>
        </div>
      </div>
      <Skeleton width="20rem" class="mx-auto" height="3rem"></Skeleton>
    </div>
    <div class="order_details" v-else>
      <div class="row">
        <div class="flex_between">
          <ui_main_title> تفاصيل الطلب </ui_main_title>
          <div
            class="contain_order_icon_modal cursor-pointer mb-3"
            @click="invoice = true"
            v-if="
              (orders_type && order.status == 'provider_finished') ||
              order.status == 'finished'
            "
          >
            <img
              src="@/assets/images/order_icon_modal.svg"
              alt="order_icon"
              class="order_icon_modal"
            />
          </div>
        </div>
        <div class="status mb-3" v-if="orders_type">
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
        <ui_main_card>
          <div class="d-flex align-items-center flex-wrap mb-3 gap-6">
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/user.svg"
                />
                <span class="text-muted f-15"> اسم العميل </span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order?.user?.name }}
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/note-2-bulk.svg"
                />
                <span class="text-muted f-15"> رقم الطلب </span>
              </div>
              <div class="f-15 m-start-20 font-bold">{{ order.id }}</div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/menu/document-text-broken.svg"
                />
                <span class="text-muted f-15"> نوع مقدم الخدمة </span>
              </div>
              <div
                class="f-15 m-start-20 font-bold"
                v-if="order.provider_type === 'company'"
              >
                شركة
              </div>
              <div
                class="f-15 m-start-20 font-bold"
                v-if="order.provider_type === 'member'"
              >
                فرد
              </div>
              <div
                class="f-15 m-start-20 font-bold"
                v-if="order.provider_type === 'both'"
              >
                شركة وفرد
              </div>
            </div>
            <!-- / -->
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/menu/document-text.svg"
                />
                <span class="text-muted f-15"> القسم الرئيسي </span>
              </div>
              <div class="f-15 m-start-20 font-bold">{{ order.category }}</div>
            </div>
            <div v-if="order.order_date != ''">
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/menu/calendar-bold.svg"
                />
                <span class="text-muted f-15"> تاريخ النقل </span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order.order_date }}
              </div>
            </div>
            <div v-if="order.order_date != ''">
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/menu/clock-bold.svg"
                />
                <span class="text-muted f-15">وقت النقل</span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order.order_time }}
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/call.svg"
                />
                <span class="text-muted f-15"> رقم جوال المستلم</span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order.receiver_phone }}
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/note-2-bulk.svg"
                />
                <span class="text-muted f-15">نوع السيارة</span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order.cartype }}
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/location.svg"
                />
                <span class="text-muted f-15"> موقع الاستلام</span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order.receive_address }}
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/location.svg"
                />
                <span class="text-muted f-15"> موقع التسليم</span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order.deliver_address }}
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/note-2-bulk.svg"
                />
                <span class="text-muted f-15">حالة الطلب </span>
              </div>
              <div class="f-15 m-start-20 font-bold">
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
          </div>
        </ui_main_card>
        <ui_main_card>
          <div class="text-muted f-15 mb-3">
            <img
              alt="img"
              title="img"
              loading="lazy"
              class="img_icon"
              src="@/assets/images/note-2-bulk.svg"
            />
            <span class="text-muted f-15"> تفاصيل نصية</span>
          </div>
          <p class="f-15 m-start-20 font-bold mb-3">
            {{ order.description }}
          </p>
          <div class="d-flex align-items-center gap-2">
            <div
              class="d-flex align-items-center gap-3"
              v-for="img in order.images"
              :key="img"
            >
              <Image
                :src="img.url"
                alt="Image"
                width="150"
                height="150"
                preview
              />
            </div>
          </div>
        </ui_main_card>
        <div :class="orders_type ? 'col-6' : 'col-12'">
          <ui_main_card v-if="order.added_services">
            <div class="text-muted f-15 mb-3">
              <img
                alt="img"
                title="img"
                loading="lazy"
                class="img_icon"
                src="@/assets/images/note-2-bulk.svg"
              />
              <span class="text-muted f-15"> الخدمات الاضافية</span>
            </div>
            <p
              class="f-15 m-start-20 font-bold"
              v-for="service in order?.added_services"
              :key="service.id"
            >
              {{ service?.name }}
            </p>
          </ui_main_card>
        </div>
        <div class="col-6" v-if="order?.is_assigned_delegate">
          <ui_main_card>
            <div class="text-muted f-15 mb-3">
              <img
                alt="img"
                title="img"
                loading="lazy"
                class="img_icon"
                src="@/assets/images/note-2-bulk.svg"
              />
              <span class="text-muted f-15"> بيانات المندوب </span>
            </div>
            <div class="flex_between">
              <div class="d-flex align-items-center gap-2">
                <img :src="order.delegate.avatar" class="delegate_avatar" alt="delegate" />
                <div>
                  {{ order?.delegate?.name }}
                </div>
              </div>
              <div class="d-flex align-items-center gap-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="../../../assets/images/call.svg"
                />
                <span class="text-muted f-15">
                  {{ order?.delegate?.phone }}</span
                >
              </div>
            </div>
          </ui_main_card>
        </div>
        <ui_main_card v-if="orders_type && order.status == 'canceled'">
          <div class="text-muted f-15 mb-3">
            <img
              alt="img"
              title="img"
              loading="lazy"
              class="img_icon"
              src="@/assets/images/note-2-bulk.svg"
            />
            <span class="text-muted f-15"> سبب الإلغاء :</span>
          </div>
          <p class="f-15 m-start-20 font-bold">
            {{ order?.canceled_reason }}
          </p>
        </ui_main_card>
        <ui_main_card
          v-if="
            (orders_type && order.status == 'delivered') ||
            (orders_type && order.status == 'provider_finished') ||
            (orders_type && order.status == 'finished')
          "
        >
          <div class="d-flex align-items-center flex-wrap mb-3 gap-6">
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/moneys-bold 1.svg"
                />
                <span class="text-muted f-15"> سعر الخدمة </span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order?.invoice.service_price }}
                <span class="ms-1"> ريال</span>
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/moneys-bold 1.svg"
                />
                <span class="text-muted f-15"> مبلغ العربون </span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order?.invoice.deposit }}
                <span class="ms-1"> ريال</span>
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/moneys-bold 1.svg"
                />
                <span class="text-muted f-15"> باقي المبلغ</span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order?.invoice.remaining_price }}
                <span class="ms-1"> ريال</span>
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/moneys-bold 1.svg"
                />
                <span class="text-muted f-15"> قيمة الخدمات الإضافية </span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order?.invoice.added_services_price }}
                <span class="ms-1"> ريال</span>
              </div>
            </div>
            <!-- / -->
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/moneys-bold 1.svg"
                />
                <span class="text-muted f-15"> ضريبة القيمة المضافة </span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order?.invoice.added_value }}
                <span class="ms-1"> ريال</span>
              </div>
            </div>
            <div>
              <div class="text-muted f-15 mb-2">
                <img
                  alt="img"
                  title="img"
                  loading="lazy"
                  class="img_icon"
                  src="@/assets/images/moneys-bold 1.svg"
                />
                <span class="text-muted f-15"> الإجمالي </span>
              </div>
              <div class="f-15 m-start-20 font-bold">
                {{ order?.invoice.total_price }}
                <span class="ms-1"> ريال</span>
              </div>
            </div>
          </div>
        </ui_main_card>
      </div>
      <ui_btn
        mode="btn main_btn w-25 m-auto p-4"
        v-if="order.status == 'pending'"
        @click="send_offer(order.id)"
      >
        ارسال عرض سعر
      </ui_btn>
      <ui_btn
        mode="btn main_btn btn-danger w-25 m-auto p-4"
        @click="finish_order(order.id)"
        v-if="orders_type && order.status == 'delivered'"
      >
        إنهاء الطلب
      </ui_btn>
      <Dialog
        v-model:visible="invoice"
        class="custom_modal_class"
        modal
        :style="{ width: '30rem' }"
      >
        <img
          src="@/assets/images/logo.svg"
          alt="done"
          class="logo_dashboard mx-auto mb-3 d-block"
        />
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">رقم الطلب</div>
          <span>:</span>
          <div class="f-15 font-bold">{{ order.id }}</div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">اسم العميل</div>
          <span>:</span>
          <div class="f-15 font-bold">{{ order?.user?.name }}</div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">نوع مقدم الخدمة</div>
          <span>:</span>
          <div class="f-15 font-bold" v-if="order.provider_type === 'company'">
            شركة
          </div>
          <div class="f-15 font-bold" v-if="order.provider_type === 'member'">
            فرد
          </div>
          <div class="f-15 font-bold" v-if="order.provider_type === 'both'">
            شركة وفرد
          </div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">القسم الرئيسي</div>
          <span>:</span>
          <div class="f-15 font-bold">{{ order?.category }}</div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">موقع الاستلام</div>
          <span>:</span>
          <div class="f-15 font-bold">
            {{ order?.receive_address }}
          </div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">موقع التسليم</div>
          <span>:</span>
          <div class="f-15 font-bold">{{ order?.deliver_address }}</div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">سعر الخدمة</div>
          <span>:</span>
          <div class="f-15 font-bold">
            {{ order?.invoice.service_price }}
            ريال
          </div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">مبلغ العربون</div>
          <span>:</span>
          <div class="f-15 font-bold">
            {{ order?.invoice.deposit }}
            <span class="ms-1"> ريال</span>
          </div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">باقي المبلغ</div>
          <span>:</span>
          <div class="f-15 font-bold">
            {{ order?.invoice.remaining_price }}
            <span class="ms-1"> ريال</span>
          </div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">قيمة الخدمات الاضافية</div>
          <span>:</span>
          <div class="f-15 font-bold">
            {{ order?.invoice.added_services_price }}
            <span class="ms-1"> ريال</span>
          </div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">ضريبة القيمة المضافه</div>
          <span>:</span>
          <div class="f-15 font-bold">
            {{ order?.invoice.added_value }}
            <span class="ms-1"> ريال</span>
          </div>
        </div>
        <div class="flex_start gap-2 mb-3">
          <div class="f-15 text-muted font-bold">الاجمالي</div>
          <span>:</span>
          <div class="f-15 font-bold">
            {{ order?.invoice.total_price }}
            <span class="ms-1"> ريال</span>
          </div>
        </div>
      </Dialog>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  order: {
    type: Object,
    required: true,
  },
  loading: {
    type: Boolean,
    required: true,
  },
});
// !** imports ** ! //
import img from "@/assets/images/cars.jpg";

// !** data ** ! //
const axios = useApi();
const orders_type = ref(false);
const gstore = useGlobalStore();
const store = useAuthStore();
const { token } = storeToRefs(store);
const { page_name, type } = storeToRefs(gstore);
const invoice = ref(false);
const { successToast, errorToast } = toastMsg();
onMounted(() => {
  if (page_name.value.includes("orders")) {
    orders_type.value = true;
  }
});

// !** method **!
const finish_order = (id) => {
  axios
    .post(
      "provider/finish-order",
      {
        order_id: id,
      },
      {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      }
    )
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      errorToast(err);
    });
};
const send_offer = (id) => {
  if (type.value == "normal") {
    navigateTo(`/orders/price_offer/${id}`);
  } else {
    errorToast("لا يمكنك ارسال عرض للطلبات المجدولة");
  }
};
</script>
