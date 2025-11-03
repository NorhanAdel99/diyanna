<template>
  <ui_container>
    <ui_space>
      <div class="row">
        <div class="col-lg-6 col-md-8">
          <div class="shadow rounded-2 p-3">
            <div v-if="data_loading">
              <skeleton height="15px" width="140px" class="mb-2 mx-auto" />
              <Skeleton
                shape="circle"
                size="7rem"
                class="mr-2 mx-auto"
              ></Skeleton>
              <div v-for="i in 8" :key="i">
                <skeleton height="15px" width="140px" class="mb-2" />
                <skeleton height="50px" width="100%" class="mb-4" />
              </div>
              <skeleton height="15px" width="140px" class="mb-2" />

              <Skeleton
                height="100px"
                width="100px"
                class="mr-2 rounded-2"
              ></Skeleton>
            </div>
            <div v-else>
              <h6 class="mb-3 font-bold text-center">بيانات الملف الشخصي</h6>
              <img
                :src="profile?.avatar"
                alt=""
                class="profile mb-3 mx-auto"
                v-if="profile && profile.acc_type === 'company'"
              />
              <div
                class="form-group mb-4"
                v-if="profile && profile.acc_type === 'company'"
              >
                <label class="form-label">القسم </label>
                <div class="flex_start flex-wrap gap-2">
                  <div v-for="i in categories" :key="i.id" class="mn-30">
                    <input
                      type="checkbox"
                      class="chechbox_input"
                      :id="'check-' + i.id"
                      v-model="category"
                      :value="i.id"
                      hidden
                      disabled
                    />
                    <label :for="'check-' + i.id" class="check_label">
                      <font-awesome-icon
                        :icon="['far', 'square-check']"
                        v-if="category.includes(i.id)"
                      />
                      <font-awesome-icon :icon="['far', 'square']" v-else />
                      <span>{{ i.name }}</span>
                    </label>
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label
                  for=""
                  class="form-label"
                  v-if="profile && profile.acc_type === 'company'"
                >
                  أسم الشركة
                </label>
                <label for="" class="form-label" v-else> أسم المستخدم </label>

                <div class="form-control flex_start">
                  {{ profile?.name }}
                </div>
              </div>
              <div v-if="profile && profile.acc_type === 'company'">
                <div class="form-group">
                  <div class="form-label">البريد الالكتروني</div>
                  <div class="form-control flex_start">
                    {{ profile?.email }}
                  </div>
                </div>
                <div class="form-group">
                  <div class="form-label">المدينة</div>
                  <div class="form-control flex_start">
                    {{ profile?.city?.name }}
                  </div>
                </div>
                <div class="form-group">
                  <div class="form-label">أسم البنك</div>
                  <div class="form-control flex_start">
                    {{ profile?.bank_name }}
                  </div>
                </div>
                <div class="form-group">
                  <div class="form-label">أسم الحساب البنكي</div>
                  <div class="form-control flex_start">
                    {{ profile?.account_name }}
                  </div>
                </div>
                <div class="form-group">
                  <div class="form-label">رقم الحساب البنكي</div>
                  <div class="form-control flex_start">
                    {{ profile?.account_number }}
                  </div>
                </div>
                <div class="form-group">
                  <div class="form-label">رقم الايبان</div>
                  <div class="form-control flex_start">
                    {{ profile?.bank_iban_number }}
                  </div>
                </div>
                <div class="form-group">
                  <div class="form-label">رقم السجل التجاري</div>
                  <div class="form-control flex_start">
                    {{ profile?.commercial_id }}
                  </div>
                </div>
                <div class="form-group">
                  <div class="form-label">صورة السجل التجاري</div>
                  <div class="d-flex align-items-center gap-3">
                    <Image
                      :src="profile?.commercial_image"
                      alt="Image"
                      width="150"
                      height="150"
                      preview
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ui_space>
  </ui_container>
</template>
<script setup>
// !** data ** ! //
const { profile, data_loading, getProfile } = useProfile();
const { categories, categories_loading, getCategories } = useCategories();
const category = ref([]);
// !** methods ** ! //
// const getProfile = async () => {
//   loading.value = true;
//   try {
//     const { data } = await axios.get("profile/show", {
//       headers: { Authorization: `Bearer ${token.value}` },
//     });
//     profile.value = data.data.user;
//     loading.value = false;
//   } catch (error) {
//     loading.value = false;
//   }
// };
// !** mounted ** ! //
onMounted(async () => {
  await getCategories();
  await getProfile();
  if (!data_loading.value) {
    profile.value = profile.value;

    if (profile.value?.categories_details?.length) {
      category.value = profile.value.categories_details.map((cat) => cat.id);
    }
  }
});
</script>
