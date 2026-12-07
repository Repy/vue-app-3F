<script setup lang="ts">
import User from './components/User.vue'

import { ref , onMounted } from 'vue'

const users = ref<Array<{ name: string; email: string }>>([])

onMounted(async () => {
    const resp = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await resp.json();
    users.value = data;
})

</script>

<template>
    <div v-for="user in users" :key="user.email">
        <User
            :name="user.name"
            :email="user.email"
        />
    </div>
</template>
