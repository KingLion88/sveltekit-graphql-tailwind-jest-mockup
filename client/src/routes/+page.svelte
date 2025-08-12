<script lang="ts">
  export let data: { hello: string; time: string };
</script>

<main class="p-6">
  <h1 class="text-2xl font-bold">{data.hello}</h1>
  <p class="text-sm text-gray-600">Server time: {data.time}</p>
</main>