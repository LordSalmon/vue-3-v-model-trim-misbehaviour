<script lang="ts" setup>
import { ref } from "vue";

const value = ref("");
</script>

<template>
    <div>
        <ol>
            <li>Type something</li>
            <li>Type a few spaces</li>
            <li>Type another character (not space)</li>
            <li>Press backspace</li>
            <li>
                See how the internal input value gets trimmed in the shadow dom,
                but not in the light dom
            </li>
        </ol>
        <pre>Value: "{{ value }}"</pre>
        <input v-model.trim="value" />
    </div>
</template>
