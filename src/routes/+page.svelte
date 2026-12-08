<script>
  import { getTime, leave } from './data.remote';
</script>

<h1>Home</h1>
<p>Server time: {await getTime()}</p>

<form {...leave}>
  <button>Continue to the external site</button>
</form>
