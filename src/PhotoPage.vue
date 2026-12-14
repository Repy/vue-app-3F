<script setup lang="ts">
import Photo from './components/Photo.vue'

import { ref , onMounted } from 'vue'

const photos = ref<Array<{ id: string; url: string; title: string }>>([])

onMounted(async () => {
    const resp = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=10');
    const data = await resp.json();
    photos.value = data;
})

</script>

<template>
    <div v-for="photo in photos" :key="photo.url">
        <Photo
            :url="photo.url"
            :title="photo.title"
            :text="photo.url"
        />
        <RouterLink :to="'/photos/'+photo.id">View Details</RouterLink>
    </div>
</template>
