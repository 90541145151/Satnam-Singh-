<template>
<div class="search-bar">
<input
v-model="q"
@input="$emit('update:query', q)"
placeholder="Search by first or last name..."
/>
</div>
</template>


<script>
export default {
props: { modelValue: String },
emits: ['update:query'],
data() {
return { q: this.modelValue || '' }
}
}
</script>