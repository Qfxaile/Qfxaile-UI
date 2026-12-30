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
  <div class="qfx-alert" :data-tone="tone" :role="urgent ? 'alert' : 'status'">
    <span class="qfx-alert__icon" aria-hidden="true"></span>
    <slot />
  </div>
</template>

<style>
.qfx-alert {
  position: relative;
  border-radius: var(--qfx-radius-control);
  padding: 0.7rem 0.875rem;
  padding-inline-start: 2.55rem;
  font-size: 0.9375em;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.qfx-alert__icon {
  position: absolute;
  inset-block-start: 0.75rem;
  inset-inline-start: 0.875rem;
  display: grid;
  width: 1.125rem;
  height: 1.125rem;
  place-items: center;
  border: 1px solid currentColor;
  border-radius: 50%;
  box-sizing: border-box;
}

.qfx-alert__icon::before {
  content: 'i';
  font:
    700 0.75rem/1 system-ui,
    sans-serif;
}

.qfx-alert[data-tone='success'] .qfx-alert__icon::before {
  content: '';
  width: 0.4rem;
  height: 0.22rem;
  border: solid currentColor;
  border-width: 0 0 1.5px 1.5px;
  transform: translateY(-1px) rotate(-45deg);
}

.qfx-alert:is([data-tone='warning'], [data-tone='danger']) .qfx-alert__icon::before {
  content: '!';
}
</style>
