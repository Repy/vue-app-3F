<script setup lang="ts">
import Photo from './components/Photo.vue'

import { ref, watch } from 'vue'
import { useRoute } from 'vue-router';

const route = useRoute();

const photo = ref<{ url: string; title: string }>({ url: '',title: ''})

watch(
  () => route.params.id,
  async (newId) => {
    const resp = await fetch('https://jsonplaceholder.typicode.com/photos/' + newId);
    const data = await resp.json();
    photo.value = data;
  },
  { immediate: true }
);

</script>

<template>
    <Photo
        :url="photo.url"
        :title="photo.title"
        :text="photo.url"
    />
</template>
