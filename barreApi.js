 
 
const workerUrl = "https://monworker.monsite.workers.dev/check-domain"; // Remplace par ton Worker
const affiliateLinks = [
  "https://www.hostinger.com/fr/domain-checker?utm_source=affiliates&utm_medium=link&utm_campaign=domain-search&domain=",
  "https://www.namecheap.com/domains/registration/results/?domain=",
  "https://www.ovh.com/fr/domaines/commande.cgi?search="
];

async function checkDomain() {
  const domainBase = document.getElementById('domainInput').value.trim();
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = "";

  if (!domainBase) {
    resultDiv.textContent = "Veuillez entrer un nom de domaine.";
    return;
  }

  resultDiv.textContent = "Vérification en cours…";

  const tlds = ["com", "net", "org"]; // Extensions à tester

  for (let tld of tlds) {
    try {
      const resp = await fetch(`${workerUrl}?name=${encodeURIComponent(domainBase)}&tld=${tld}`);
      const data = await resp.json();

      if (data.availability === "true") {
        redirectRandom(data.domain);
        return;
      } else {
        resultDiv.innerHTML += `❌ ${data.domain} n’est pas disponible.<br>`;
      }
    } catch (err) {
      console.error(err);
      resultDiv.innerHTML += `⚠️ Impossible de vérifier ${domainBase}.${tld}.<br>`;
    }
  }
}

function redirectRandom(domain) {
  const randomLink = affiliateLinks[Math.floor(Math.random() * affiliateLinks.length)];
  const finalLink = randomLink + encodeURIComponent(domain);
  document.getElementById('result').innerHTML = `✅ ${domain} est disponible ! <a href="${finalLink}" target="_blank">Acheter maintenant</a>`;
}
 
