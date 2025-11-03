import { defineStore } from "pinia";

// Axios
const axios = useApi();

// success response
const { response } = responseApi();
// device id confige
const apiKey =
  "BGCuf3XUktBJ13LiBorFaQEsHFhFa-ahtS_-MxFEYu4jB4p_F4gICVHc9DwOZr_BnrYzexlRQ-fFnjSW2Y9HH6M";
const firebaseConfig = {
  apiKey: "AIzaSyA3oiQ4-Bu1v2jR663DM-AMNEMWrDK0xx4",
  authDomain: "calla-ea319.firebaseapp.com",
  projectId: "calla-ea319",
  storageBucket: "calla-ea319.appspot.com",
  messagingSenderId: "698865801900",
  appId: "1:698865801900:web:c96a946d1a8a96d9179d09",
  measurementId: "G-ZPDXNRJ5S9",
};

export const useAuthStore = defineStore("auth", {
  state: () => ({
    profile: {},
    token: '',
    isLoggedIn: false,
    newPhone: "",
    notificationToken: '',
    notStutus: false,
    device_id: '',
    isNavigatingToLogin: false,
    from_index: '',
    phone: '',
    status: 'active',
  }),
  getters: {
    user: (state) => state.authUser,
    isCount: (state) => state.count,
    userStaus: (state) => state.status
  },
  actions: {
    // Sign In
    async handellogin(formData, isRegister = false) {
      const endpoint = isRegister ? "company/register" : "company/mobile/login"; // Choose the correct endpoint
      const res = await axios.post(endpoint, formData);

      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;

      if (status === "success") {
        this.token = data.token;
        this.phone = data.user.phone;
        this.profile = data.user;
        return { status: "success", msg: msg, data: data };
      } else if (status === "needActive") {
        this.authUser = data.user;
        this.token = data.token;

        return { status: "needActive", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },
    // Sign Up
    async handelRegister(formData) {
      const res = await axios.post("company/info/complete", formData, {
        headers: { Authorization: `Bearer ${this.token}` },
      });
      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;
      if (status == "success") {
        return { status: "success", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },

    // Verification Code
    async handelVerification(formData) {
      const res = await axios.post("account/activation", formData, {
        headers: { Authorization: `Bearer ${this.token}` },
      });
      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;
      if (status == "success") {
        // this.profile = data.user;

        if (data.user.completed_info == true) {
          this.isLoggedIn = true;
        } else if (
          data.user.completed_info == false &&
          data.user.acc_type == "company_user"
        ) {
          this.isLoggedIn = true;
        } else {
          this.isLoggedIn = false;
        }

        return { status: "success", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },
    // Logout
    async handelLogout() {
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };
      const res = await axios.post(
        "/logout",
        { device_id: "2222222222", device_type: "android" },
        config
      );
      let status = res.data.key;
      let msg = res.data.msg;
      if (
        status == "success" ||
        status == "blocked" ||
        status == "unauthenticated"
      ) {
        this.isLoggedIn = false;
        this.token = '';
        this.notStutus = '';
        this.profile = '';

        return { status: "success", msg: msg };
      } else {
        return { status: "error", msg: msg };
      }
    },

    // delete account
    async deleteAccountHandler() {
      // formData.append("device_id", this.device_id);
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };
      const res = await axios.post(
        "/profile/delete",
        { device_id: "2222222222", device_type: "android" },
        config
      );
      let status = res.data.key;
      let msg = res.data.msg;
      if (
        status == "success" ||
        status == "blocked" ||
        status == "unauthenticated"
      ) {
        this.token = null;
        this.isLoggedIn = false;
        this.authUser = null;
        navigateTo("/");
        return { status: "success", msg: msg };
      } else {
        return { status: "error", msg: msg };
      }
    },
    // Verification Code
    async handelVerificationPhone(formData, config) {
      const res = await axios.post(
        "/profile/current-phone-activation",
        formData,
        config
      );
      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;
      if (status == "success") {
        return { status: "success", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },

    // Activation Phone Code
    async handelActivationPhone(formData, config) {
      const res = await axios.post(
        "/profile/changed-phone-activation",
        formData,
        config
      );
      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;
      if (status == "success") {
        return { status: "success", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },
    // New Phone
    async updatePhone(formData) {
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };
      const resData = await axios.post(
        "profile/send-new-phone",
        formData,
        config
      );
      if (response(resData) == "success") {
        // this.authUser = resData.data.data.user;
        // this.newPhone = resData.data.data.user.changed_phone;
        return { status: "success", msg: resData.data.msg };
      } else {
        return { status: "error", msg: resData.data.msg };
      }
    },
    // stored device id
    async storeDeviceId(deviceId) {
      this.device_id = deviceId;
    },

    setIsNavigatingToLogin(value) {
      this.isNavigatingToLogin = value;
    },
    set_phone(value) {
      this.phone = value;
    },
    async GetCount() {
      try {
        await axios
          .get("/unseen-notifications-count", {
            headers: {
              Authorization: `Bearer ${this.token}`,
            },
          })
          .then((res) => {
            this.count = res.data?.data?.num_not_seen_notifications || 0;
            this.status = res.data.user_status;
          });
      } catch (error) {
        console.error(error);
      }
    },
    resetUser() {
      this.token = null;
      this.isLoggedIn = false;
      this.authUser = null;
      this.profile = null;
      navigateTo("/auth/login");
    },
  },
  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
});
