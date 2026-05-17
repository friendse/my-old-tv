<template>
  <section class="channel-list">
    <h2>频道列表</h2>
    <ul>
      <li
        v-for="channel in channels"
        :key="channel.id"
        :class="{ active: channel.id === currentIndex }"
        @click="selectChannel(channel.id)"
      >
        <span>{{ channel.label }}</span>
        <small>{{ channel.url.slice(0, 36) }}...</small>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useTvStore } from '../stores/tv'

const store = useTvStore()
const { channels, currentIndex } = storeToRefs(store)
const { selectChannel } = store
</script>
