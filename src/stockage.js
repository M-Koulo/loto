import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

const CLE = 'tirages';
export const aujourdhui = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const lire = async () => JSON.parse((await AsyncStorage.getItem(CLE)) || '[]');

// octets aléatoires sécurisés, sans biais, ordre de sortie conservé
function cinqNumeros() {
  const nums = [];
  while (nums.length < 5) {
    const x = Crypto.getRandomBytes(1)[0];
    const n = x % 90 + 1;
    if (x < 180 && !nums.includes(n)) nums.push(n);
  }
  return nums;
}

let enCours = false;
export async function tirer() {
  if (enCours) return lire();
  enCours = true;
  try {
    const hist = await lire(), jour = aujourdhui();
    // refuse le même jour, et aussi si la date du téléphone a été reculée
    if (hist[0] && jour <= hist[0].jour) return hist;
    const suite = [{ id:jour, jour, numeros:cinqNumeros(), cree_le:new Date().toISOString() }, ...hist];
    await AsyncStorage.setItem(CLE, JSON.stringify(suite));
    return suite;
  } finally { enCours = false; }
}
