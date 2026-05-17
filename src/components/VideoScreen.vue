<template>
  <div
    ref="screenRef"
    class="video-screen"
    :class="{ 'is-off': !powerOn, 'is-fullscreen': isFullscreen }"
    :style="{ aspectRatio }"
  >
    <video
      v-if="currentChannel"
      ref="videoRef"
      class="video-screen__video"
      :src="currentChannel.url"
      :muted="muted"
      :volume="volumeLevel"
      autoplay
      playsinline
      @ended="store.nextChannel"
      @loadeddata="syncPlayback"
      @play="store.setPlaying(true)"
      @pause="handlePause"
    />
    <div v-else class="video-screen__empty">暂无频道</div>
    <div class="video-screen__overlay"></div>
    <div class="video-screen__hud">
      <span>{{ currentChannel?.label ?? '--' }}</span>
      <span>{{ playing ? 'PLAY' : 'PAUSE' }}</span>
      <span>{{ muted ? 'MUTE' : `VOL ${volume}` }}</span>
    </div>
    <button class="video-screen__fullscreen" @click="toggleFullscreen">
      {{ isFullscreen ? '退出全屏' : '全屏' }}
    </button>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useTvStore } from '../stores/tv'

const store = useTvStore()
const { powerOn, currentChannel, muted, playing, aspectRatio, volume } = storeToRefs(store)
const screenRef = ref(null)
const videoRef = ref(null)
const isFullscreen = ref(false)
const switchingChannel = ref(false)
const volumeLevel = computed(() => volume.value / 100)

function syncPlayback() {
  if (!videoRef.value) return
  if (powerOn.value && playing.value) {
    videoRef.value.play().catch(() => store.setPlaying(false))
  } else {
    videoRef.value.pause()
  }
}

function handlePause() {
  if (!switchingChannel.value) store.setPlaying(false)
}

function syncFullscreenState() {
  isFullscreen.value = document.fullscreenElement === screenRef.value
}

function toggleFullscreen() {
  if (!screenRef.value) return
  if (document.fullscreenElement === screenRef.value) {
    document.exitFullscreen()
  } else {
    screenRef.value.requestFullscreen()
  }
}

watch(
  () => currentChannel.value?.url,
  async () => {
    switchingChannel.value = true
    await nextTick()
    if (videoRef.value) {
      videoRef.value.load()
      syncPlayback()
    }
    switchingChannel.value = false
  },
)

watch(volumeLevel, (value) => {
  if (videoRef.value) videoRef.value.volume = value
})

watch([powerOn, playing], syncPlayback)

onMounted(() => {
  document.addEventListener('fullscreenchange', syncFullscreenState)
})

onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', syncFullscreenState)
})
</script>
