<script lang="ts" setup>
import { ref, useTemplateRef, nextTick } from "vue";

const input = useTemplateRef("input");

const initialValue = "initial value      a";

const value = ref(initialValue);
async function simulate() {
    input.value.focus();
    input.value.value = initialValue;
    input.value.dispatchEvent(new Event("input"));
    input.value.dispatchEvent(new Event("onupdate:modelValue"));
    await nextTick();
    input.value.value = "initial value      ";
    input.value.dispatchEvent(new Event("input"));
    input.value.dispatchEvent(new Event("onupdate:modelValue"));
    await nextTick();
    input.value.blur();
    (document.activeElement as HTMLElement)?.blur();
    await nextTick();
    setTimeout(() => {
        input.value.focus();
    }, 100);
}
</script>

<template>
    <div>
        <ol>
            <li>Either press 'Simulate user action' or:</li>
            <li>Type something</li>
            <li>Type a few spaces</li>
            <li>Type another character (not space)</li>
            <li>Press backspace</li>
            <li>
                <p style="margin: 0; max-width: 30rem">
                    See how the internal input value gets trimmed in the shadow
                    dom, but not in the light dom. Not until you refocus the
                    input, the internal input value gets trimmed
                </p>
            </li>
        </ol>
        <div style="display: flex; gap: 0.5rem">
            <button @click="simulate()">Simulate user action</button>
            <button @click="value = initialValue">Reset</button>
        </div>
        <pre>Value: "{{ value }}"</pre>
        <input ref="input" v-model.trim="value" />
    </div>
</template>
