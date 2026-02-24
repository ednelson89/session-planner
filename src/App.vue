<template>
  <!-- <v-responsive class="border rounded" max-height="300">
      <v-app :theme="theme">
        <v-app-bar class="px-3">
          <v-spacer></v-spacer>

          <v-btn :prepend-icon="theme === 'light' ? 'mdi-weather-sunny' : 'mdi-weather-night'" text="Toggle Theme" slim
            @click="onClick"></v-btn>
        </v-app-bar>

        <v-main>
          <v-container>
            <h1>Main Content</h1>
          </v-container>
        </v-main>
      </v-app>
    </v-responsive> -->

  <v-app>
    <v-container>
      <Navigation></Navigation>
    </v-container>
    <v-main id="v-main-div">
      <v-container :fluid="true" class="content-container">
        <AddExcercise></AddExcercise>
        <!-- Begin List Organizer -->
        <v-row>
          <h2>2. Organize List</h2>
        </v-row>
        <v-row>
          <ListView :roomNumber="1"></ListView>
          <ListView :roomNumber="2"></ListView>
          <ListView :roomNumber="3"></ListView>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import Navigation from './components/nav/Navigation.vue';
import AddExcercise from './components/AddExcercise.vue';
import ListView from './components/ListView.vue';
import { useGeneralStore } from '@/stores/general';

const store = useGeneralStore()

</script>

<style scoped></style>
