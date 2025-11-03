<template>
  <div class="form-group mb-4" v-if="identifier">
    <label class="form-label">
      <slot></slot>
    </label>
    <label
      :for="identifierId"
      class="base-image-input identifier position-relative"
    >
      <img
        v-if="imageUrl || newImage"
        :src="imageUrl"
        alt="Image Preview"
        title="Preview"
      />
      <span v-if="!imageUrl" class="select">
        <img
          src="@/assets/images/upload_icon.svg"
          alt="camera"
          title="camera"
        />
      </span>

      <input
        type="file"
        @change="handleFileChange"
        hidden
        :id="identifierId"
        :key="key"
        :name="name"
        accept="image/*"
      />
      <div @click="removeImage($event)" v-if="imageUrl" class="remove_img">
        <font-awesome-icon :icon="['fas', 'circle-xmark']" />
      </div>
    </label>
  </div>
  <div class="d-flex align-items-center justify-content-center gap-1" v-else>
    <label :for="id" class="base-image-input">
      <img
        v-if="imageUrl"
        :src="imageUrl"
        alt="Image Preview"
        title="preview"
      />
      <span v-if="!imageUrl" class="select">
        <img src="@/assets/images/upload_icon.svg" alt="user" title="user" />
      </span>

      <input
        type="file"
        @change="handleFileChange"
        hidden
        :id="id"
        :name="name"
        accept="image/*"
      />
    </label>
  </div>
</template>

<script setup>
import { ref, onMounted, defineProps, defineEmits } from "vue";

const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  additionalValue: {
    type: String,
    default: "",
  },
  identifier: {
    type: Boolean,
    default: false,
  },
  identifierId: {
    type: String,
    default: "",
  },
  id: {
    type: String,
    required: true,
    default: null,
  },
  index: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  multiple: {
    type: Boolean,
    required: true,
  },
  edit: {
    type: Boolean,
    default: false,
  },
  upload: {
    type: Boolean,
    default: false,
  },
  imageUrl: {
    type: String,
    default: "",
  },
  key: {
    type: String,
    default: "",
  },
  newImage: {
    type: String,
    default: "",
  },
});

const emits = defineEmits([
  "update:modelValue",
  "updateMyImgs",
  "removeImage",
  "updateMyImgs2",
]);

const imageUrl = ref(props.modelValue);

const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (file && validateImageFile(file)) {
    const reader = new FileReader();
    reader.onload = (event) => {
      imageUrl.value = event.target.result;
      emits("updateMyImgs", imageUrl.value);
      emits("update:modelValue", imageUrl.value);
    };
    reader.readAsDataURL(file);
  } else {
    console.error("Invalid file type");
    imageUrl.value = require("@/assets/imgs/profile.svg");
  }
};

watch(
  () => props.newImage,
  (newVal) => {
    if (newVal) {
      imageUrl.value = newVal;
      console.log(imageUrl.value);
    }
  }
);

const validateImageFile = (file) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/jpg",
    "image/webp",
    "image/avif",
    "image/svg+xml",
  ];
  return allowedTypes.includes(file.type);
};

const removeImage = (event) => {
  imageUrl.value = null;
  emits("update:modelValue", null);
  emits("removeImage");
  event.preventDefault();
};
</script>

<style lang="scss">
@use "@/assets/css/helpers/_variables" as *;
.base-image-input {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px dashed $main;
  position: relative;
  display: flex;
  margin-bottom: 15px;
  align-items: center;
  justify-content: center;

  &.identifier {
    border: 1px dashed $main;
    width: 100px;
    border-radius: 5px;
    img {
      border-radius: 5px;
    }
  }

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
}

.choose_btn {
  padding: 2px 25px;
  font-size: 10px !important;
  font-weight: bold;
  color: white;
  background-color: $main;
  border-radius: 5px;
}

.camera {
  width: 35px;
  height: 35px;
  object-fit: contain;
}
.remove_img {
  position: absolute;
  top: -8px;
  left: -8px;
  color: red;
  svg {
    width: 20px !important;
  }
}
</style>
