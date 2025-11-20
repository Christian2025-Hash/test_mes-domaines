addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

const DOMAIN_DUCK_KEY = "TA_CLE_DOMAINDUCK"; // Remplace par ta vraie clé

async function handleRequest(request) {
  const url = new URL(request.url)
  const domain = url.searchParams.get("name") // ex: ?name=monsite
  const tld = url.searchParams.get("tld") || "com" // par défaut .com

  if (!domain) {
    return new Response(JSON.stringify({ error: "Pas de domaine fourni" }), {
      headers: { "Content-Type": "application/json" },
      status: 400
    })
  }

  const fullDomain = `${domain}.${tld}`
  const apiUrl = `https://us.domainsduck.com/api/get/?domain=${encodeURIComponent(fullDomain)}&apikey=${DOMAIN_DUCK_KEY}`

  try {
    const resp = await fetch(apiUrl)
    const data = await resp.json()
    return new Response(JSON.stringify({ domain: fullDomain, availability: data.availability }), {
      headers: { "Content-Type": "application/json" }
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: "Erreur API" }), {
      headers: { "Content-Type": "application/json" },
      status: 500
    })
  }
}
