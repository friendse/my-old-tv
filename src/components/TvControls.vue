<template>
  <section class="tv-controls">
    <button @click="togglePower">{{ powerOn ? '关机' : '开机' }}</button>
    <button @click="prevChannel">上一台</button>
    <button @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
    <button @click="nextChannel">下一台</button>
    <button @click="toggleMute">{{ muted ? '取消静音' : '静音' }}</button>
  </section>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useTvStore } from '../stores/tv'

const store = useTvStore()
const { powerOn, playing, muted } = storeToRefs(store)
const { togglePower, nextChannel, prevChannel, toggleMute, togglePlay } = store
</script>
