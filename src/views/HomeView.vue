<template>
  <section class="tv-layout">
    <RetroTvShell>
      <template #screen>
        <VideoScreen />
      </template>
    </RetroTvShell>

    <aside class="side-panel">
      <ChannelList />
      <TvControls />
    </aside>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import RetroTvShell from '../components/RetroTvShell.vue'
import VideoScreen from '../components/VideoScreen.vue'
import ChannelList from '../components/ChannelList.vue'
import TvControls from '../components/TvControls.vue'
import { useTvStore } from '../stores/tv'

const store = useTvStore()

onMounted(() => {
  store.resumeForHomeReturn()
})

onBeforeRouteLeave(() => {
  store.pauseForRouteLeave()
})
</script>
