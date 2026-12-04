<script lang="ts">
  let { size = 30 }: { size?: number } = $props();
  // each instance needs its own gradient id
  const gid = `logo-bg-${Math.random().toString(36).slice(2, 8)}`;
</script>

<svg viewBox="0 0 1024 1024" width={size} height={size} aria-hidden="true">
  <defs>
    <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#323b46" />
      <stop offset="1" stop-color="#12161b" />
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" rx="232" fill="url(#{gid})" />
  <g stroke-linecap="round" stroke-width="84">
    <g stroke="#e6e9ec" stroke-opacity=".18">
      <line x1="512" y1="170" x2="512" y2="400" />
      <line x1="512" y1="624" x2="512" y2="854" />
      <line x1="170" y1="512" x2="400" y2="512" />
      <line x1="624" y1="512" x2="854" y2="512" />
    </g>
    <g stroke="#eef1f4">
      <line x1="512" y1="250" x2="512" y2="400" />
      <line x1="512" y1="624" x2="512" y2="720" />
      <line x1="290" y1="512" x2="400" y2="512" />
      <line x1="624" y1="512" x2="770" y2="512" />
    </g>
  </g>
  <g fill="#f2c443" stroke="#12161b" stroke-width="18">
    <rect x="432" y="196" width="160" height="96" rx="30" />
    <rect x="432" y="680" width="160" height="96" rx="30" />
    <rect x="248" y="432" width="96" height="160" rx="30" />
    <rect x="728" y="432" width="96" height="160" rx="30" />
  </g>
  <rect x="470" y="470" width="84" height="84" rx="18" fill="#f2c443" />
</svg>
