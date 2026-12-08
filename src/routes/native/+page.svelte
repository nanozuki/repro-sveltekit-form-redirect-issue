<script>
  import { getTime, leave } from '../data.remote';
</script>

<h1>Native form (workaround)</h1>
<p>Server time: {await getTime()}</p>

<!-- Not spreading `leave` keeps the form unenhanced, so the browser follows the redirect itself. -->
<form method={leave.method} action={leave.action}>
  <button>Continue to the external site</button>
</form>
