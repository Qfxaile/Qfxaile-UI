<script lang="ts">
export const title = '输入框'
export const description = '通过 v-model 绑定字符串。用 label 关联输入框，使用 invalid 标记错误。'
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { QInput } from '../../src'
const query = ref('')
const invalid = computed(() => query.value.length > 12)
</script>

<template>
  <div class="field">
    <label for="sample-query">关键词</label>
    <QInput
      id="sample-query"
      v-model="query"
      type="search"
      :invalid="invalid"
      aria-describedby="query-summary"
    />
    <span id="query-summary">{{
      invalid ? '请输入最多 12 个字符。' : '当前输入：' + (query || '空')
    }}</span>
  </div>
</template>
