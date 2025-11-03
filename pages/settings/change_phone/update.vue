<template>
    <ui_container>
      <ui_space>
        <div class="row">
          <div class="col-lg-6 col-md-8">
            <div class="shadow rounded-2">
              <h5 class="p-4 otp_title p-3">تغيير رقم الجوال :</h5>
              <hr class="m-0 p-0" />
  
              <form @submit.prevent="activation" ref="loginForm" class="p-4">
                <img
                  src="@/assets/images/animate.gif"
                  alt="otp"
                  loading="lazy"
                  class="otp_img mx-auto mb-4"
                />
                <div class="mb-4 otp_desc">
                  من فضلك قم بإدخال كود التحقق المرسل
                </div>
                <div class="flex_center mb-4 mx-auto w-75">
                  <v-otp-input
                    dir="ltr"
                    class="otp-inputs"
                    ref="otpInput"
                    input-classes="otp-input"
                    separator="   "
                    :num-inputs="4"
                    :should-auto-focus="true"
                    input-type="letter-numeric"
                    :conditionalClass="['one', 'two', 'three', 'four']"
                    @on-change="handleOnComplete"
                    @on-complete="handleOnComplete"
                  />
                </div>
  
                <div
                  class="d-flex align-items-center justify-content-center gap-1 mb-4"
                >
                  <span> الوقت المتبقي </span>
                  <div class="text-center" v-if="timerRunning && timer >= 10">
                    {{ timer }} : 00
                  </div>
                  <div v-if="timerRunning && timer < 10">0{{ timer }} : 00</div>
                  <div class="text-center" v-if="!timerRunning">00 : 00</div>
                </div>
                <button
                  type="button"
                  class="resendCodeBtn main_color mb-4 m-auto d-block"
                  :disabled="disabledBtn"
                  @click="resendCode"
                >
                  <span :class="{ 'spin-animation': isSpinning }">
                    <font-awesome-icon :icon="['fas', 'repeat']" />
                  </span>
                  اعادة اراسال
                </button>
                <ui_btn
                  mode="btn main_btn w-75 mb-4 mx-auto"
                  type="submit"
                  :disabled="loading_btn"
                >
                  <span> تأكيد </span>
                  <span
                    class="spinner-border spinner-border-sm ms-2"
                    v-if="loading_btn"
                    role="status"
                    aria-hidden="true"
                  ></span>
                </ui_btn>
              </form>
            </div>
          </div>
        </div>
      </ui_space>
    </ui_container>
  </template>
  <script setup>
  import VOtpInput from "vue3-otp-input";
  
  /*************** DATA **************** */
  const timer = ref(30);
  const timerRunning = ref(false);
  const disabledBtn = ref(false);
  const phone = ref("");
  const axios = useApi();
  const activ_code = ref("");
  const isSpinning = ref(false);
  const otpInput = ref(null);
  const loading_btn = ref(false);
  const store = useAuthStore();
  const { token } = storeToRefs(store);
  const { successToast, errorToast } = toastMsg();
  let config = {
    headers: {
      Authorization: `Bearer ${token.value}`,
    },
  };
  
  /*************** Props **************** *
  /*************** Methods **************** */
  const handleOnComplete = async (value) => {
    activ_code.value = value;
  };
  const spinner = () => {
    isSpinning.value = true;
    // Stop spinning after 5 seconds
    setTimeout(() => {
      isSpinning.value = false;
    }, 2000);
  };
  const startCounter = () => {
    timerRunning.value = true;
    disabledBtn.value = true;
    const interval = setInterval(() => {
      timer.value--;
      if (timer.value === 0) {
        clearInterval(interval);
        timerRunning.value = false;
        disabledBtn.value = false;
      }
    }, 1000);
  };
  
  const resendCode = () => {
    disabledBtn.value = false;
    spinner();
    axios
      .post("/code/resend", {}, config)
      .then((res) => {
        if (res.data.key == "success") {
          successToast(res.data.msg);
          timer.value = 30;
          startCounter();
        } else {
          errorToast(res.data.msg);
        }
      })
      .catch((err) => {
        errorToast(err);
      });
  };
  
  const activation = async () => {
    loading_btn.value = true;
    const fd = new FormData();
    fd.append("code", activ_code.value);
  
   await axios
      .post("profile/update-phone" , fd , config)
      .then((res) => {
        if (res.data.key == "success") {
          navigateTo("/settings");
          successToast(res.data.msg);
        } else {
          errorToast(res.data.msg);
        }
      })
      .catch((err) => {
        errorToast(err);
      });
  
    loading_btn.value = false;
  };
  /*************** Mounted **************** */
  onMounted(() => {
    startCounter();
  });
  </script>
  <style lang="scss">
  .otp_img {
    width: 200px;
    height: 200px;
    display: block;
  }
  .contain_otp {
    .main_card {
      padding: 0px;
    }
  }
  .otp_desc {
    color: #000;
    text-align: center;
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
  }
  .otp_title {
    color: #000;
    font-size: 24px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
  }
  </style>
  