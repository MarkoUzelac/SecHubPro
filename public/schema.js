const schema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "NetSec Violations",
  "description": "Neovisno istraživanje komercijalnog spywarea, mobilne privatnosti i digitalnog nadzora.",
  "url": "https://security.markouzelacuzy.com/",
  "inLanguage": ["hr", "en"],
  "publisher": {
    "@type": "Organization",
    "name": "UZY Labs",
    "url": "https://markouzelacuzy.com/"
  }
};
const node = document.createElement("script");
node.type = "application/ld+json";
node.textContent = JSON.stringify(schema);
document.head.append(node);
