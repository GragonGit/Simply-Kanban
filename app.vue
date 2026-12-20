<template>
<NuxtPage />
<footer class="legal">
  <a href="https://gragongit.github.io/Info/#impressum">{{ $t('app.imprint') }}</a>
  ·
  <a href="https://gragongit.github.io/Info/#datenschutz">{{ $t('app.privacy') }}</a>
</footer>
</template>

<style lang="sass" scoped>
.legal
  position: fixed
  bottom: 0
  right: 0

  margin: 0.25rem

  font-size: 11px
</style>
