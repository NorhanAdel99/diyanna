<template>
    <ui_container>
      <ui_space>
        <div class="row">
          <div class="col-lg-6 col-md-8">
            <div class="shadow rounded-2 p-3">
              <div v-if="terms_loading">
                <skeleton
                  height="10px"
                  width="140px"
                  class="mb-3 mx-auto"

                />
                <skeleton
                  height="150px"
                  width="150px"
                  class="mb-3 mx-auto"
                 
                />
                <skeleton
                  height="10px"
                  width="100%"
                  class="mb-3"
                  v-for="i in 5"
                  :key="i"
                />
              </div>
              <div v-else>
                <h6 class="mb-3 font-bold text-center">الشروط والاحكام</h6>
                <img
                  src="../assets/images/about.svg"
                  alt="privacy"
                  class="about_img"
                />

                <p class="about">
                  {{ terms }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </ui_space>
    </ui_container>
</template>
  <script setup>
const { terms, terms_loading, getTerms } = useTerms();
onMounted(async () => {
  await getTerms();
  if (!terms_loading.value) {
    terms.value = terms.value; 
    console.log(terms.value);
  }
});
</script>