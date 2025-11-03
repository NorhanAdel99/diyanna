<template>
  <div class="no_data">
    <img src="@/assets/images/no-data.png" alt="" />
    <slot></slot>
  </div>
</template>
<style lang="scss" >
.no_data {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 50px 0;
  img {
    width: 50px;
    height: 50px;
    object-fit: contain;
  }
}
</style>
