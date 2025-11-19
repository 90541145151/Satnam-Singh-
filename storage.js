const STORAGE_KEY = 'mtm6407_contacts_v1'


export function loadContacts() {
try {
const raw = localStorage.getItem(STORAGE_KEY)
return raw ? JSON.parse(raw) : defaultContacts()
} catch (e) {
console.error('Failed to parse contacts from localStorage', e)
return defaultContacts()
}
}


export function saveContacts(list) {
localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}


function defaultContacts() {
// A few example contacts to start with; optional
return [
{ id: '1', firstName: 'Alice', lastName: 'Brown', email: 'alice.brown@example.com', phone: '416-555-0101', notes: '' },
{ id: '2', firstName: 'Bob', lastName: 'Clark', email: 'bob.clark@example.com', phone: '416-555-0102', notes: '' },
{ id: '3', firstName: 'Charlie', lastName: 'Doe', email: 'charlie.doe@example.com', phone: '416-555-0103', notes: '' }
]
}


export function generateId() {
return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}