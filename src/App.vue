<script setup lang="ts">
import LightDom from "./components/LightDom.vue";
import ShadowDom from "./components/ShadowDom.vue";
</script>

<template>
    <h2
        style="font-family: sans-serif; text-align: center; margin-bottom: 3rem"
    >
        This is a small showcasing on how the v-model.trim directive works in
        the Light DOM vs the Shadow DOM
    </h2>
    <div
        style="
            width: 100%;
            display: flex;
            align-items: center;
            gap: 8px;
            flex-direction: column;
        "
    >
        <LightDom />
        <shadow-root-component />
    </div>
</template>

<style scoped></style>
