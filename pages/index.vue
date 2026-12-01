<script setup>
import page from '~/assets/mirror.json'

useHead({ bodyAttrs: { class: "home wp-singular page-template-default page page-id-2281 wp-custom-logo wp-embed-responsive wp-theme-astra ast-desktop ast-page-builder-template ast-no-sidebar astra-4.13.10 ast-single-post ast-inherit-site-logo-transparent ast-hfb-header ast-full-width-primary-header elementor-default elementor-kit-2284 elementor-page elementor-page-2281 astra-addon-4.13.8 ast-header-loaded e--ua-blink e--ua-chrome e--ua-webkit" } })
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div class="mirror-page" v-html="page.body" />
</template>

<style>
/* the mirrored stylesheet owns the layout; this only prevents Nuxt defaults from shifting it */
.mirror-page { display: block; }
</style>
