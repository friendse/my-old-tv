<template>
  <div class="app-shell">
    <header class="topbar">
      <div>
        <p class="eyebrow">Retro TV</p>
        <h1>复古模拟电视</h1>
      </div>
      <nav class="topnav">
        <RouterLink to="/">首页</RouterLink>
        <RouterLink to="/settings">设置</RouterLink>
        <RouterLink to="/about">关于</RouterLink>
      </nav>
    </header>

    <main class="main-grid">
      <RouterView />
    </main>
  </div>
</template>
