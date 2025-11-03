<template>
  <div @click="open_dialog(user.id)">
 
    <div
  :class="[
    type == 'details'
      ? 'id_card p-3 cursor-menu mb-4 flex_between'
      : 'id_card p-3 mb-3 d-flex gap-2 align-items-center position-relative',
    isActive ? 'active' : '',
    clickLocked ? 'disabled' : ''
  ]"
>

      <div
        :class="
          type == 'premision' || type == 'details' || type == 'delegates'
            ? 'd-flex align-items-center  gap-2  my-3'
            : 'flex_start  gap-3'
        "
      >
        <img
          v-if="type != 'premision' && type != 'details'"
          :src="user?.avatar"
          class="circle_img"
          title="profile"
          alt="profile"
        />
        <h6>
          {{ user?.name }}
        </h6>
      </div>
      <div v-if="management" class="flex_start gap-2 mn-30">
        <img
          alt="img"
          title="img"
          loading="lazy"
          class="img_icon"
          src="@/assets/images/call.svg"
        />
        <span class="text-muted f-15"> {{ user?.phone }}</span>
      </div>
      <img
        src="../../assets/images/trash-broken.svg"
        alt="trash"
        v-if="management"
        @click="delete_card(user.id, $event)"
        class="delete_icon"
      />
    </div>
  </div>
  <!-- dialog to select delegate -->
  <Dialog
    v-model:visible="active"
    class="custom_modal_class"
    modal
    :style="{ width: '30rem' }"
  >
    <img src="@/assets/images/done.gif" alt="done" class="done_gif" />
    <p class="dialog_text">
      {{ msg }}
    </p>
  </Dialog>
  <!-- dialog to remove delegate -->
  <Dialog
    v-model:visible="delete_dialog"
    class="custom_modal_class"
    modal
    :style="{ width: '40rem' }"
  >
    <img src="@/assets/images/report.svg" alt="done" class="report_img" />
    <p class="dialog_text mb-4">هل أنت متأكد أنك تريد حذف المندوب ؟</p>

    <div class="flex_center gap-3">
      <ui_btn mode="btn main_btn xlg p-4" @click="delete_delegate">
        نعم
      </ui_btn>
      <ui_btn
        mode="btn main_btn  xlg btn-danger p-4"
        @click="delete_dialog = false"
      >
        لا
      </ui_btn>
    </div>
  </Dialog>
</template>
<script setup>
// !** imports ** ! //
import Dialog from "primevue/dialog";
// !** props ** ! //
const props = defineProps({
  card: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
    default: "delgate",
  },
  user: {
    type: Object,
    required: true,
  },
});
// !** data ** ! //
const emit = defineEmits(["delegateDeleted"]);
const active = ref(false);
const card_id = ref("");
const delete_dialog = ref(false);
const msg = ref("تم اسناد الطلب للمندوب وإرسال عرض السعر بنجاح");
const gstore = useGlobalStore();
const { clickLocked, management } = storeToRefs(gstore);
const { setClickLocked } = gstore;
const delegate_id = ref("");
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const isActive = ref(false);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  }
}
const { successToast, errorToast } = toastMsg();
const route = useRoute();

// !** methods ** ! //
const open_dialog = (id) => {
  if (clickLocked.value) return;

  card_id.value = id;

  if (gstore.page_name == "price_offer") {
    assign_order_to_delegate(id);
    return;
  }

  if (props.type == "delgate") {
    active.value = true;
    setTimeout(() => navigateTo("/"), 3000);
  } else if (props.type == "premision") {
    navigateTo(`/premisions/${id}`);
  }

  if (management.value) {
    navigateTo(`/delegates/${id}`);
  }
};
const { price , amount } = storeToRefs(gstore);


const assign_order_to_delegate = (id) => {
  isActive.value = true;

  axios
    .post("company/make-offer-assign-delegate", {
      delegate_id: id,
      deposit: amount.value,
      price: price.value,
      order_id: route.params.id,
    }, config)
    .then((res) => {
      if (res.data.key == "success") {
        setClickLocked(true); 
        active.value = true;

        setTimeout(() => {
          active.value = false;
          navigateTo("/");
        }, 3000);
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      errorToast(err);
      setClickLocked(false); 

    })
    .finally(() => {
      isActive.value = false;
    });
};


// method to delete delegate
const delete_card = (id, event) => {
  delete_dialog.value = true;
  delegate_id.value = id;
  event.stopPropagation();
  event.preventDefault();
};

// delete delegate
const delete_delegate = () => {
  axios.post("company/delete-delegate" , { delegate_id: delegate_id.value } , config).then((res) => {
    if (res.data.key == "success") {
      delete_dialog.value = false;
      active.value = true;
      msg.value = "تم حذف المندوب بنجاح";
      emit("delegateDeleted");

      setTimeout(() => {
        active.value = false;
        msg.value = "تم اسناد الطلب للمندوب وإرسال عرض السعر بنجاح";
      }, 3000);
    } else {
      errorToast(res.data.msg);
      delete_dialog.value = false;

    }
  });
};

// !** onMounted ** ! /

// set management to false on left page

// !** watch ** ! //
watch(
  () => management.value,
  (newVal) => {
    if (newVal) {
      management.value = newVal;
    }
  }
);
onUnmounted(() => {
gstore.set_page_name(null);
setClickLocked(false);

gstore.setpriceOffer(null , null);
});
</script>
<style scoped>
.disabled {
  pointer-events: none;
  opacity: 0.6;
}

</style>
