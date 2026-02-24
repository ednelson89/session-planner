<template>
    <v-app-bar :elevation="2" scroll-behavior="hide" scroll-threshold="308">
        <template v-slot:prepend>
            <router-link class="navLinks" to="/" variant="plain">
                <img src="../../assets/ChimeraLogo Transparent.PNG" alt="Chimera Banner Symbol" class="banner_image" />
            </router-link>
        </template>

        <v-app-bar-title>Training Session Designer</v-app-bar-title>

        <v-menu open-on-hover v-if="$vuetify.display.smAndDown">
            <template v-slot:activator="{ props }">
                <v-btn v-bind="props" icon @click="showMenu = !showMenu">
                    <v-icon>mdi-dots-vertical</v-icon>
                </v-btn>
            </template>
            <v-list>
                <v-list-item>
                    <v-btn href="https://session-clocks.chimeracrosstraining.com/">Session Clocks</v-btn>
                </v-list-item>
                <v-list-item>
                    <SaveLoad></SaveLoad>
                </v-list-item>
            </v-list>
        </v-menu>

        <template v-if="$vuetify.display.mdAndUp">
            <v-btn href="https://session-clocks.chimeracrosstraining.com/">Session Clocks</v-btn>

            <SaveLoad></SaveLoad>
        </template>
    </v-app-bar>
</template>

<script setup>
import { ref } from 'vue'
import SaveLoad from '@/components/SaveLoad.vue';

const showMenu = ref(false)

</script>

<style scoped>
.banner_image {
    max-width: 3rem;
}
</style>