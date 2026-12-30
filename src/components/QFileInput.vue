<script setup lang="ts">
import { FileCheck2, UploadCloud } from '@lucide/vue'
import { onMounted, onUnmounted, ref, useAttrs, useId } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  /** 校验失败时标记字段无效，错误说明通过 aria-describedby 关联。 */
  invalid?: boolean
  /** 禁止选择文件。 */
  disabled?: boolean
  /** 文件类型、大小等业务约束的显示说明，实际校验由使用方执行。 */
  hint?: string
}>()
const attrs = useAttrs()
const input = ref<HTMLInputElement>()
const names = ref<string[]>([])
const hintId = useId()
let form: HTMLFormElement | null | undefined

/** 选择器仅展示文件名，原始 FileList 由原生 input 和 change 事件提供。 */
function selected(event: Event) {
  names.value = Array.from((event.target as HTMLInputElement).files ?? [], (file) => file.name)
}
function reset() {
  names.value = []
}
onMounted(() => {
  form = input.value?.form
  form?.addEventListener('reset', reset)
})
onUnmounted(() => form?.removeEventListener('reset', reset))
</script>

<template>
  <div
    class="qfx-upload"
    :data-disabled="props.disabled || undefined"
    :data-invalid="invalid || undefined"
  >
    <span class="qfx-upload__icon" aria-hidden="true">
      <FileCheck2 v-if="names.length" :size="20" :stroke-width="1.6" />
      <UploadCloud v-else :size="20" :stroke-width="1.6" />
    </span>
    <div class="qfx-upload__content">
      <span class="qfx-upload__title">{{ names.length ? names.join('、') : '点击选择文件' }}</span>
      <span v-if="hint || !names.length" :id="hintId" class="qfx-upload__hint">{{
        hint || '从设备中选择要上传的文件'
      }}</span>
    </div>
    <span class="qfx-upload__action" aria-hidden="true">{{ names.length ? '更换' : '浏览' }}</span>
    <input
      v-bind="attrs"
      ref="input"
      class="qfx-file-input"
      type="file"
      :disabled="disabled"
      :aria-invalid="invalid || undefined"
      :aria-describedby="
        [attrs['aria-describedby'], hint || !names.length ? hintId : undefined]
          .filter(Boolean)
          .join(' ') || undefined
      "
      @change="selected"
    />
  </div>
</template>

<style>
.qfx-upload {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.875rem;
  min-width: 0;
  min-height: 5.25rem;
  padding: 1rem;
  border: 1px dashed var(--qfx-color-border);
  border-radius: var(--qfx-radius-panel);
  background: var(--qfx-color-subtle);
  color: var(--qfx-color-text);
  transition:
    border-color 150ms ease,
    background-color 150ms ease;
}
.qfx-upload:hover:not([data-disabled]) {
  border-color: var(--qfx-color-primary);
  background: var(--qfx-color-hover);
}
.qfx-upload__icon {
  display: grid;
  flex: none;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  background: var(--qfx-color-surface);
  border: 1px solid var(--qfx-color-border);
  border-radius: 0.7rem;
  box-shadow: var(--qfx-shadow-control);
  color: var(--qfx-color-primary);
}
.qfx-upload__content {
  min-width: 0;
  flex: 1;
  display: grid;
  gap: 0.2rem;
}
.qfx-upload__title {
  font-size: 0.9375rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.qfx-upload__hint {
  font-size: 0.8125rem;
  color: var(--qfx-color-muted);
  line-height: 1.5;
}
.qfx-upload__action {
  flex: none;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--qfx-color-primary);
}
.qfx-file-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
.qfx-upload:has(.qfx-file-input:focus-visible) {
  border-color: var(--qfx-color-focus);
  outline: 3px solid color-mix(in srgb, var(--qfx-color-focus) 14%, transparent);
  outline-offset: 2px;
}
.qfx-upload[data-invalid] {
  border-color: var(--qfx-tone-danger-text);
  background: var(--qfx-tone-danger-bg);
}
.qfx-upload:is([data-disabled], :has(.qfx-file-input:disabled)) {
  opacity: 0.5;
}
.qfx-file-input:disabled {
  cursor: not-allowed;
}
@media (prefers-reduced-motion: reduce) {
  .qfx-upload {
    transition: none;
  }
}
</style>
