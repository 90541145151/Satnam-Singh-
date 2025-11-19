<template>
<div v-if="contact">
<h2>{{ contact.firstName }} {{ contact.lastName }}</h2>


<div class="detail-row"><strong>Email:</strong> {{ contact.email }}</div>
<div class="detail-row"><strong>Phone:</strong> {{ contact.phone || '—' }}</div>
<div class="detail-row"><strong>Notes:</strong> {{ contact.notes || '—' }}</div>


<div class="actions">
<router-link :to="`/edit/${contact.id}`" class="btn">Edit</router-link>
<button class="btn danger" @click="remove">Delete</button>
<router-link to="/" class="btn ghost">Back</router-link>
</div>
</div>
<div v-else>
<p>Contact not found.</p>
</div>
</template>


<script>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { loadContacts, saveContacts } from '../utils/storage'


export default {
setup() {
const route = useRoute()
const router = useRouter()
const id = route.params.id


const all = loadContacts()
const contact = ref(all.find(c => c.id === id) || null)


function remove() {
if (!confirm('Delete this contact?')) return
const updated = all.filter(c => c.id !== id)
saveContacts(updated)
router.push('/')
}


return { contact, remove }
}
}
</script>