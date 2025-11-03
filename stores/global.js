// store/global.js
import { defineStore } from "pinia";
const { response } = responseApi();
const axios = useApi();

export const useGlobalStore = defineStore("global", {
  id: "global",
  state: () => ({
    type: "normal",
    status: "current",
    page_name:'',
    management: false,
    active_data: "personal_data",
    settlement:"Due",
    clickLocked: false,
    price: null,
    amount: null
  }),
  actions: {
    set_type(type) {
      this.type = type;
    },
    set_status(status) {
      this.status = status;
    },
    set_page_name(page_name) {
      this.page_name = page_name;
    },
    set_management(management) {
      this.management = management;
      // alert(  'set' , management);
      console.log(management , 'set success');
    },
    set_active_data(active_data) {
      this.active_data = active_data;
    },
    set_settlement(settlement) {
      this.settlement = settlement;
    },
     setClickLocked(val)  {
      this.clickLocked = val;
    },
    setpriceOffer(price , amount )  {
      this.price = price;
      this.amount = amount;
    },
  },
  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
});
