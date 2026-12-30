---
title: Samples
aside: false
next: false
prev: false
---

<script setup>
import { onMounted } from 'vue'
import { useRouter, withBase } from 'vitepress'

const router = useRouter()
onMounted(() => router.go(withBase('/samples/intro')))
</script>

# Samples

Redirecting to [Intro](./intro)…
