import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { videos } from '../../videos-data.js'

const storageKeys = {
  aspectRatio: 'retro-tv-aspect-ratio',
  volume: 'retro-tv-volume',
  defaultChannel: 'retro-tv-default-channel',
}

const availableAspectOptions = [
  { label: '原始比例', value: 'auto' },
  { label: '复古 4:3', value: '4 / 3' },
  { label: '宽屏 16:9', value: '16 / 9' },
  { label: '电影 21:9', value: '21 / 9' },
  { label: '竖屏 9:16', value: '9 / 16' },
  { label: '方屏 1:1', value: '1 / 1' },
]

function readSetting(key, fallback) {
  return localStorage.getItem(key) ?? fallback
}

export const useTvStore = defineStore('tv', () => {
  const savedDefaultChannel = Number(readSetting(storageKeys.defaultChannel, '0'))
  const powerOn = ref(true)
  const currentIndex = ref(Number.isFinite(savedDefaultChannel) ? savedDefaultChannel : 0)
  const muted = ref(false)
  const playing = ref(false)
  const aspectRatio = ref(readSetting(storageKeys.aspectRatio, '4 / 3'))
  const volume = ref(Number(readSetting(storageKeys.volume, '80')))
  const defaultChannel = ref(currentIndex.value)
  const aspectOptions = ref(availableAspectOptions)
  const resumeOnHomeReturn = ref(false)

  const channels = computed(() =>
    videos.map((url, index) => ({
      id: index,
      label: `CH ${String(index + 1).padStart(2, '0')}`,
      url,
    })),
  )

  const currentChannel = computed(() => channels.value[currentIndex.value] ?? null)

  function turnOn() {
    powerOn.value = true
  }

  function turnOff() {
    powerOn.value = false
    playing.value = false
  }

  function togglePower() {
    powerOn.value ? turnOff() : turnOn()
  }

  function selectChannel(index) {
    if (!channels.value.length) return
    currentIndex.value = (index + channels.value.length) % channels.value.length
    powerOn.value = true
    playing.value = true
  }

  function nextChannel() {
    selectChannel(currentIndex.value + 1)
  }

  function prevChannel() {
    selectChannel(currentIndex.value - 1)
  }

  function toggleMute() {
    muted.value = !muted.value
  }

  function togglePlay() {
    if (!powerOn.value) powerOn.value = true
    playing.value = !playing.value
  }

  function setPlaying(value) {
    playing.value = value
  }

  function setAspectRatio(value) {
    aspectRatio.value = availableAspectOptions.some((option) => option.value === value) ? value : 'auto'
    localStorage.setItem(storageKeys.aspectRatio, aspectRatio.value)
  }

  function setVolume(value) {
    const nextVolume = Math.min(100, Math.max(0, Number(value)))
    volume.value = Number.isFinite(nextVolume) ? nextVolume : 80
    localStorage.setItem(storageKeys.volume, String(volume.value))
    if (volume.value > 0) muted.value = false
  }

  function setDefaultChannel(index) {
    if (!channels.value.length) return
    defaultChannel.value = (Number(index) + channels.value.length) % channels.value.length
    localStorage.setItem(storageKeys.defaultChannel, String(defaultChannel.value))
  }

  function pauseForRouteLeave() {
    resumeOnHomeReturn.value = powerOn.value && playing.value
    playing.value = false
  }

  function resumeForHomeReturn() {
    if (powerOn.value && resumeOnHomeReturn.value) playing.value = true
    resumeOnHomeReturn.value = false
  }

  return {
    powerOn,
    currentIndex,
    muted,
    playing,
    aspectRatio,
    volume,
    defaultChannel,
    aspectOptions,
    channels,
    currentChannel,
    turnOn,
    turnOff,
    togglePower,
    selectChannel,
    nextChannel,
    prevChannel,
    toggleMute,
    togglePlay,
    setPlaying,
    setAspectRatio,
    setVolume,
    setDefaultChannel,
    pauseForRouteLeave,
    resumeForHomeReturn,
  }
})
