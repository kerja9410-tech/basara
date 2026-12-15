/** Ink-cut radio portraits. Only static, known cast data is interpolated. */
export function portrait(name:string) {
  const lily=name==='Lily', mika=name==='Mika',leo=name==='Leo'
  if(!lily&&!mika&&!leo)return ''
  const accent=lily?'#f38862':mika?'#86d7c3':'#ffc55d'
  const hair=lily?'M15 85Q9 51 20 26Q31 5 55 11Q87 12 81 54L89 87L63 80L64 39L35 30L31 83Z':mika?'M24 54L19 29L25 16L51 9L72 15L81 31L73 54L67 36L31 38Z':'M22 52L14 33L22 34L17 20L33 23L31 12L60 5L81 15L74 16L86 29L78 47L66 32L36 36Z'
  return `<svg width="68" height="68" viewBox="0 0 100 100" role="img" aria-label="${name}" style="flex:none;border:1px solid ${accent};border-radius:5px">
    <path fill="#172730" d="M0 0H100V100H0Z"/>
    <circle cx="51" cy="47" r="41" fill="${accent}"/>
    <path fill="#17212a" d="${hair}"/>
    <path fill="#aa6149" d="M38 60L36 76L18 86L51 102L84 84L63 74L61 60Z"/>
    <path fill="#edaf7c" d="M25 37L40 21L66 24L75 39L69 62L55 75L46 75L31 63Z"/>
    <path fill="#af6249" d="M52 30L74 32L69 62L55 75H46L34 63L50 67L59 61L51 55Z"/>
    <path fill="#19232b" d="M24 47L20 30L35 16L64 15L77 26L75 48L67 33L${lily?'47 26L29 46':mika?'53 29L31 33':'55 38L58 30L33 39'}Z M31 44L42 42L46 46L34 45Z M55 45L62 42L69 44L57 46Z M36 48H44L40 51Z M57 48H65L60 51Z M47 61H58L52 63Z"/>
    ${mika?'<path stroke="#19232b" stroke-width="2.5" fill="none" d="M30 45H46V53H32ZM46 47H55M55 45H71L68 53H55Z"/><path fill="#394045" d="M31 57L45 67H58L70 55L67 67L55 77H45L33 66Z"/>':''}
    <path fill="#202d36" d="M0 100L8 86L34 73L50 90L67 73L94 85L100 100Z"/>
    <path fill="${accent}" d="M18 84L33 72L49 90L36 84L41 97ZM57 97L67 74L80 81L68 81Z"/>
  </svg>`
}
