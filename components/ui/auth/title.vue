<template>
    <div class="text-center">
        <h5 class="main_title mb-4">
            <slot name="title"></slot>
        </h5>
        <h6 class="sub_title">
            <slot name="sub_title"></slot>
        </h6>
    </div>
</template>
<style scoped>
.main_title{
    font-size: 24px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
}
.sub_title{
    color: #B2B2B2;
text-align: center;
font-size: 18px;
font-style: normal;
font-weight: 400;
line-height: normal;
}
</style>