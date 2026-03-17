<template>
    <v-col :cols="mobile ? '12' : '4'">
        <h3>Room {{ roomNumber }} | Total Time: {{ roomTotalTime }}
        </h3>
        <div class="drag-container">
            <VueDraggableNext
                :list="roomNumber == 1 ? store.room1List : roomNumber == 2 ? store.room2List : store.room3List"
                group="excercises" item-key="id">
                <div v-for="(item, index) in roomNumber == 1 ? store.room1List : roomNumber == 2 ? store.room2List : store.room3List" :key="item.id" class="drag-item" @click="setFocused(item)">
                    {{ index + 1 }}. {{ item.eName }} | x{{ item.eReps }} | {{ item.eDur }} seconds |
                    <v-btn icon @click="deleteItem(index)">
                        <v-icon>mdi-delete</v-icon>
                    </v-btn>
                </div>
            </VueDraggableNext>
        </div>
    </v-col>
</template>
<script setup>
import { computed } from 'vue';
import { useGeneralStore } from '@/stores/general';
import { VueDraggableNext } from 'vue-draggable-next'
import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()

const props = defineProps({
    roomNumber: Number,
})

const store = useGeneralStore()

function setFocused(item) {
    item.roomNum = props.roomNumber
    store.focusedItem = item
}

const deleteItem = (itemInd) => {
    if (props.roomNumber == 1) {
        store.room1List.splice(itemInd, 1)
    } else if (props.roomNumber == 2) {
        store.room2List.splice(itemInd, 1)
    } else if (props.roomNumber == 3) {
        store.room3List.splice(itemInd, 1)
    }
}

const roomTotalTime = computed(() => {
    let tempTotal = 0
    if (props.roomNumber == 1) {
        store.room1List.forEach((record) => {
            tempTotal = tempTotal + record.eDur
        })
    } else if (props.roomNumber == 2) {
        store.room2List.forEach((record) => {
            tempTotal = tempTotal + record.eDur
        })
    } else if (props.roomNumber == 3) {
        store.room3List.forEach((record) => {
            tempTotal = tempTotal + record.eDur
        })
    }
    console.info(`${tempTotal} seconds`)
    let dateObj = new Date(tempTotal * 1000);
    let hours = dateObj.getUTCHours();
    let minutes = dateObj.getUTCMinutes();
    let seconds = dateObj.getSeconds();
    let timeString = hours.toString().padStart(2, '0') + ':' +
        minutes.toString().padStart(2, '0') + ':' +
        seconds.toString().padStart(2, '0');
    return timeString
})

</script>

<style scoped>
.drag-container {
    min-height: 400px;
    max-height: 400px;
    padding: 20px;
    border: solid 1px #d8d7d7c7;
    border-radius: 5px;
    background-color: #4a48488d;
    overflow-y: scroll;
}

.drag-item {
    padding: 10px;
    margin: 5px 0;
    background: #f0f0f0;
    border-radius: 4px;
    cursor: move;
    transition: background 0.2s;
}

.drag-item:hover {
    background: #e0e0e0;
}

.delIcon {
    color: #151414 !important;
}

.material-symbols-outlined {
    font-variation-settings:
        'FILL' 0,
        'wght' 400,
        'GRAD' 0,
        'opsz' 24
}
</style>
