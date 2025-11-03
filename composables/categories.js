export const useCategories = () => {
  const categories = ref([]);
  const categories_loading = ref(true);
const store = useAuthStore();
const { token } = storeToRefs(store);
  const axios = useApi();

  const getCategories = async () => {
    categories_loading.value = true;
    try {
      const res = await axios.get("categories?type=logistic" , {
        headers: {
          Authorization: `Bearer ${token.value}`,
        }
      });
      if (res.data.key === "success") {
        categories.value = res.data.data.categories;
      } else {
        console.log(res.data.msg);
      }
    } catch (err) {
      console.error(err);
    } finally {
      categories_loading.value = false;
    }
  };

  return {
    categories,
    categories_loading,
    getCategories,
  };
};
