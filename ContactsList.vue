<template>
<div>
<SearchBar @update:query="setQuery" />


<div v-if="filtered.length === 0" class="empty">No contacts found.</div>


<ul class="contacts-list">
<li v-for="c in filtered" :key="c.id" class="contact-item">
<router-link :to="`/contacts/${c.id}`">{{ c.lastName }}, {{ c.firstName }}</router-link>
<span class="email">{{ c.email }}</span>
</li>
</ul>
</div>
</template>


<script>
import { ref, computed } from 'vue'
import { loadContacts } from '../utils/storage'
import SearchBar from '../components/SearchBar.vue'


export default {
components: { SearchBar },
setup() {
const contacts = ref(loadContacts())
// sort alphabetically by last name
contacts.value.sort((a, b) => a.lastName.localeCompare(b.lastName))


const query = ref('')
function setQuery(q) {
query.value = q.trim().toLowerCase()
}


const filtered = computed(() => {
if (!query.value) return contacts.value
return contacts.value.filter(c => {
return (
c.firstName.toLowerCase().includes(query.value) ||
c.lastName.toLowerCase().includes(query.value)
)
})
})


return { filtered, setQuery }
}
}
</script>