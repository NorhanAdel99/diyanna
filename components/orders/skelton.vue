<template>
    <div class="order_card mb-4">
      <div class="row">
        <div class="flex_between flex-wrap mb-3 gap-3" v-for="i in 2" :key="i">
          <div v-for="i in 3" :key="i">
            <div class="d-flex gap-3 mb-2">
              <Skeleton width="1rem" hight="1rem"></Skeleton>
              <Skeleton width="5rem" hight="1rem"></Skeleton>
            </div>
            <Skeleton width="6rem" hight="1rem"></Skeleton>
          </div>
        </div>
      </div>
    </div>
</template>
