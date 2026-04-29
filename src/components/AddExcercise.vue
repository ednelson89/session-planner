<template>
    <!-- Begin Excercise Form -->
    <v-row>
        <h2>1. Add an Excercise</h2>
    </v-row>
    <v-row justify="center">
        <v-col :cols="mobile ? '12' : '4'">
            <label for="excerciseNameInput">Excercise Name:</label>
            <input type="text" id="excerciseNameInput" v-model="eName" @input="updateFocusedItem('1')">
        </v-col>
        <v-col :cols="mobile ? '12' : '4'">
            <label for="excerciseNameInput"># of Reps:</label>
            <input type="text" id="excerciseRepsInput" v-model="eReps" @input="updateFocusedItem('2')">
        </v-col>
        <v-col :cols="mobile ? '12' : '4'">
            <label for="excerciseDurInput">Excercise Duration (in seconds):</label>
            <input type="number" id="excerciseDurInput" v-model="eDur" @input="updateFocusedItem('3')">
        </v-col>
        <v-col :cols="mobile ? '12' : '4'">
            <label for="roomNumInput">Room Number:</label>
            <select id="roomNumInput" v-model="roomNum">
                <option value="" disabled>Select a Room</option>
                <option :value="1">Room 1</option>
                <option :value="2">Room 2</option>
                <option :value="3">Room 3</option>
            </select>
        </v-col>
        <v-col :cols="mobile ? '12' : '4'">
            <label for="blockLengthInput">Total Length of Block (in minutes, default 15 mins):</label>
            <input type="number" id="blockLengthInput" text="15" v-model="totalTime">
        </v-col>
    </v-row>
    <v-row>
        <v-col :cols="mobile ? 8 : 2">
            <v-btn @click="addToList()">Add</v-btn>
        </v-col>
        <v-col :cols="mobile ? 8 : 2">
            <v-btn @click="clearForm()">Clear</v-btn>
        </v-col>
    </v-row>
    <!-- End Excercise Form -->
</template>
<script setup>
import { ref, watch } from 'vue';
import { useGeneralStore } from '@/stores/general';
import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()

const eName = ref('')
const eDur = ref('')
const eReps = ref('')
const totalTime = ref(15)

const roomNum = ref()

const store = useGeneralStore()

function updateFocusedItem(oper) {
    if (store.focusedItem) {
        if (oper == 1) {
            store.focusedItem.eName = eName.value
        } else if (oper == 2) {
            store.focusedItem.eReps = eReps.value
        } else if (oper == 3) {
            store.focusedItem.eDur = eDur.value
        }
    }
}

watch(
    () => store.focusedItem,
    (nItem, oItem) => {
        if (nItem != oItem) {
            eName.value = nItem.eName
            eDur.value = nItem.eDur
            eReps.value = nItem.eReps
            totalTime.value = nItem.totalTime
            roomNum.value = nItem.roomNum
        }
    }
)

function clearForm() {
    eName.value = ''
    eDur.value = ''
    eReps.value = ''
    totalTime.value = ''
    roomNum.value = ''

    store.focusedItem = {}
}

function addToList() {
    let temp = {
        eName: eName.value,
        eDur: eDur.value,
        eReps: eReps.value,
        totalTime: totalTime.value
    }

    if (roomNum.value == 1) {
        store.room1List.push(temp)
    } else if (roomNum.value == 2) {
        store.room2List.push(temp)
    } else if (roomNum.value == 3) {
        store.room3List.push(temp)
    }

    eName.value = ''
    eDur.value = ''
    eReps.value = ''
    totalTime.value = 15

    store.focusedItem = {}
}
</script>

<style scoped>
label {
    display: block;
}
</style>