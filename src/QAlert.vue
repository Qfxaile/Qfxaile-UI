<script setup lang="ts">
withDefaults(
  defineProps<{
    /** 提示的语义色，默认为 neutral。 */
    tone?: 'neutral' | 'success' | 'warning' | 'danger'
    /** 紧急消息使用 alert 角色，其余消息使用 status 角色。 */
    urgent?: boolean
  }>(),
  { tone: 'neutral' },
)
</script>

<template>
  <div class="qfx-alert" :data-tone="tone" :role="urgent ? 'alert' : 'status'"><slot /></div>
</template>
