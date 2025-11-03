<template>
      <ui_container>
        <ui_space>
          <div class="row">
            <div class="col-lg-6 col-md-8">
          
              <div class="shadow rounded-2 p-3" >
                <div v-if="loading">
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
                  
                <h6 class="mb-3 font-bold text-center">  من نحن </h6>
                <img src="../assets/images/privacy.svg" alt="privacy" class="about_img">
                <p class="about">
                  {{ data }}
                </p>
              </div>

              </div>
            </div>
          </div>
        </ui_space>
      </ui_container>
  </template>
   <script setup>
   const axios = useApi();
   const data = ref("");
   const loading = ref(false);
   const get_data = async () => {
     loading.value = true;
     try {
       const res = await axios.get("about");
       if (res.data.key === "success") {
         data.value = res.data.data.about;
       } else {
         console.log(res.data.msg);
       }
     } catch (err) {
       console.log(err);
     } finally {
       loading.value = false;
     }
   };
   onMounted(() => {
     get_data();
   });
   </script>