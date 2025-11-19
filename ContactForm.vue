<template>
<div>
<h2>{{ isEdit ? 'Edit Contact' : 'Add New Contact' }}</h2>


<form @submit.prevent="submit">
<label>First name
<input v-model="form.firstName" required />
</label>


<label>Last name
<input v-model="form.lastName" required />
</label>


<label>Email
<input v-model="form.email" type="email" required />
</label>


<label>Phone
<input v-model="form.phone" />
</label>


<label>Notes
<textarea v-model="form.notes"></textarea>
</label>


<div class="form-actions">
<button class="btn" type="submit">{{ isEdit ? 'Save' : 'Create' }}</button>
<router-link to="/" class="btn ghost">Cancel</router-link>
</div>
</form>
</div>
</template>


<script>
import { reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { loadContacts, saveContacts, generateId } from '../utils/storage'


export default {
setup() {
const router = useRouter()
const route = useRoute()
const id = route.params.id


const all = loadContacts()
const isEdit = Boolean(id)


const form = reactive({ firstName: '', lastName: '', email: '', phone: '', notes: '' })


if (isEdit) {
const found = all.find(c => c.id === id)
if (found) Object.assign(form, found)
}


function submit() {
if (!form.firstName || !form.lastName || !form.email) {
alert('First name, last name and email are required.')
return
}


if (isEdit) {
const idx = all.findIndex(c => c.id === id)
if (idx !== -1) {
all[idx] = { ...all[idx], ...form }
saveContacts(all)
router.push(`/contacts/${id}`)
} else {
alert('Contact not found')
}
} else {
const newId = generateId()
const newContact = { id: newId, ...form }
</script>