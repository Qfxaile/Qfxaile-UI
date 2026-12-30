<script setup lang="ts">
withDefaults(
  defineProps<{
    /** 标签的语义色，默认为 neutral。 */
    tone?: 'neutral' | 'success' | 'warning' | 'danger'
  }>(),
  { tone: 'neutral' },
)
</script>

<template>
  <span class="qfx-badge" :data-tone="tone"><slot /></span>
</template>

<style>
.qfx-badge {
  display: inline-block;
  border-radius: 999px;
  padding: 0.2em 0.68em;
  font-size: 0.8125em;
  font-weight: 650;
  line-height: 1.4;
}
</style>
