const STORAGE_KEYS = {
  produits: 'tidokla_produits',
  achats: 'tidokla_achats',
  chargesFixes: 'tidokla_charges_fixes',
  chargesVariables: 'tidokla_charges_variables',
  production: 'tidokla_production',
  ventes: 'tidokla_ventes',
  fournisseurs: 'tidokla_fournisseurs',
  clients: 'tidokla_clients',
  commandes: 'tidokla_commandes',
  user: 'tidokla_user',
  langue: 'tidokla_langue'
};

function getData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function setData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getProduits() { return getData(STORAGE_KEYS.produits); }
function saveProduits(list) { setData(STORAGE_KEYS.produits, list); }

function getAchats() { return getData(STORAGE_KEYS.achats); }
function saveAchats(list) { setData(STORAGE_KEYS.achats, list); }

function getChargesFixes() { return getData(STORAGE_KEYS.chargesFixes); }
function saveChargesFixes(list) { setData(STORAGE_KEYS.chargesFixes, list); }

function getChargesVariables() { return getData(STORAGE_KEYS.chargesVariables); }
function saveChargesVariables(list) { setData(STORAGE_KEYS.chargesVariables, list); }

function getProduction() { return getData(STORAGE_KEYS.production); }
function saveProduction(list) { setData(STORAGE_KEYS.production, list); }

function getVentes() { return getData(STORAGE_KEYS.ventes); }
function saveVentes(list) { setData(STORAGE_KEYS.ventes, list); }

function getFournisseurs() { return getData(STORAGE_KEYS.fournisseurs); }
function saveFournisseurs(list) { setData(STORAGE_KEYS.fournisseurs, list); }

function getClients() { return getData(STORAGE_KEYS.clients); }
function saveClients(list) { setData(STORAGE_KEYS.clients, list); }

function getCommandes() { return getData(STORAGE_KEYS.commandes); }
function saveCommandes(list) { setData(STORAGE_KEYS.commandes, list); }

function getUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.user));
  } catch {
    return null;
  }
}

function saveUser(user) {
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
}

function getStats() {
  const produits = getProduits();
  const achats = getAchats();
  const chargesFixes = getChargesFixes();
  const chargesVariables = getChargesVariables();
  const production = getProduction();
  const ventes = getVentes();

  const totalAchats = achats.reduce((s, a) => s + (a.total || 0), 0);
  const totalCharges = [...chargesFixes, ...chargesVariables]
    .reduce((s, c) => s + (c.montant || 0), 0);
  const totalProduction = production.reduce((s, p) => s + (p.quantite || 0), 0);
  const totalVentes = ventes.reduce((s, v) => s + (v.montant || 0), 0);

  return {
    nbProduits: produits.length,
    totalAchats,
    totalCharges,
    totalProduction,
    totalVentes,
    benefice: totalVentes - totalAchats - totalCharges,
    produits,
    achats,
    production,
    ventes
  };
}

function initDemoData() {
  if (getProduits().length === 0) {
    saveProduits([
      { id: 1, nom: "Huile d'Argan", quantite: 50, prix: 250 },
      { id: 2, nom: 'Amandes', quantite: 100, prix: 80 },
      { id: 3, nom: 'Miel', quantite: 30, prix: 120 }
    ]);
  }
}
