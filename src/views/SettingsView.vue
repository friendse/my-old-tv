<template>
  <section class="settings-page">
    <div class="settings-page__header">
      <p class="eyebrow">TV Preferences</p>
      <h2>设置</h2>
      <p>调整电视画面、声音和启动频道，设置会自动保存在本机浏览器。</p>
    </div>

    <div class="settings-grid">
      <label class="setting-card">
        <span>画面比例</span>
        <select :value="aspectRatio" @change="setAspectRatio($event.target.value)">
          <option v-for="option in aspectOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </label>

      <label class="setting-card">
        <span>音量</span>
        <div class="range-control">
          <input type="range" min="0" max="100" :value="volume" @input="setVolume($event.target.value)" />
          <strong>{{ volume }}%</strong>
        </div>
      </label>

      <label class="setting-card">
        <span>默认频道</span>
        <select :value="defaultChannel" @change="setDefaultChannel($event.target.value)">
          <option v-for="channel in channels" :key="channel.id" :value="channel.id">
            {{ channel.label }}
          </option>
        </select>
      </label>

      <div class="setting-card setting-card--actions">
        <span>快捷开关</span>
        <div class="settings-actions">
          <button @click="togglePower">{{ powerOn ? '关机' : '开机' }}</button>
          <button @click="toggleMute">{{ muted ? '取消静音' : '静音' }}</button>
          <button @click="selectChannel(defaultChannel)">切到默认频道</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useTvStore } from '../stores/tv'

const store = useTvStore()
const { powerOn, muted, volume, aspectRatio, defaultChannel, channels, aspectOptions } = storeToRefs(store)
const { setVolume, setAspectRatio, setDefaultChannel, selectChannel, togglePower, toggleMute } = store
</script>
