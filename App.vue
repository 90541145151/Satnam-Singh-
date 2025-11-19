<template>
  <div class="app">
    <header class="header">
      <h1 class="logo">Contact Book</h1>
      <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/add">Add Contact</router-link>
      </nav>
    </header>

    <router-view />
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>
