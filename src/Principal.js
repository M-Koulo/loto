import { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView, AppState, ActivityIndicator, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lire, tirer, aujourdhui } from './stockage';
import { C, s, Logo, Bouton, Boules } from './ui';

const dateFR = j => j ? j.split('-').reverse().join('/') : '';
const heure = d => new Date(d).toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' });
const duree = x => [x/3600, x%3600/60, x%60].map(v => String(Math.floor(v)).padStart(2,'0')).join(':');
const ONGLETS = { Accueil:'home', Tirage:'dice', Historique:'time', Profil:'person' };

export default function Principal() {
  const [onglet, setOnglet] = useState('Accueil');
  const [hist, setHist] = useState(null), [now, setNow] = useState(new Date());
  const [erreur, setErreur] = useState(''), [occupe, setOccupe] = useState(false);

  const appeler = useCallback(async action => {
    setOccupe(true);
    try { setHist(await action()); setNow(new Date()); setErreur(''); }
    catch { setErreur('Lecture ou enregistrement impossible.'); }
    setOccupe(false);
  }, []);
  useEffect(() => {
    appeler(lire);
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const jour = aujourdhui(now), dernier = hist?.[0];
  const bloque = !!dernier && jour <= dernier.jour;
  const t = bloque ? dernier : null;
  // prochain tirage : minuit après le dernier jour tiré
  const [a, m, j] = (dernier?.jour || jour).split('-').map(Number);
  const reste = Math.max(0, Math.ceil((new Date(a, m-1, j+1) - now)/1000));
  const statut = !hist ? 'Chargement…' : t ? 'Tirage du jour effectué' : 'Votre tirage vous attend';
  const partager = x => Share.share({ message:`Tirage 5/90 du ${dateFR(x.jour)} : ${x.numeros.join(' - ')}` });

  return (<View style={{ flex:1 }}>
    <ScrollView key={onglet} contentContainerStyle={s.page}>
      {onglet === 'Accueil' && <>
        <Logo taille={240} />
        <Text style={s.titre}>Tirage 5/90</Text>
        <Text style={s.texte}>Cinq numéros de 1 à 90, une fois par jour.</Text>
        <View style={s.carte}>
          <Text style={s.titre}>{dateFR(jour)}</Text>
          <Text style={s.texte}>{statut}</Text>
        </View>
        <Bouton titre="EFFECTUER MON TIRAGE" onPress={() => setOnglet('Tirage')} />
      </>}
      {onglet === 'Tirage' && <>
        <Text style={s.titre}>{statut}</Text>
        {t && <View style={s.carte}>
          <Boules nums={t.numeros} />
          <Text style={s.texte}>Prochain tirage dans</Text>
          <Text style={s.titre}>{duree(reste)}</Text>
          <Bouton titre="Partager (WhatsApp, SMS…)" onPress={() => partager(t)} />
        </View>}
        {hist && !t && <Bouton titre={occupe ? 'Tirage en cours…' : 'Tirer mes 5 numéros'} off={occupe}
          onPress={() => appeler(tirer)} />}
      </>}
      {onglet === 'Historique' && <>
        <Text style={s.titre}>Historique</Text>
        {!hist?.length && <Text style={s.texte}>Aucun tirage pour le moment.</Text>}
        {hist?.map(x => (<Pressable key={x.id} style={s.carte} onPress={() => partager(x)}>
          <Text style={s.texte}>{dateFR(x.jour)} à {heure(x.cree_le)} (toucher pour partager)</Text>
          <Boules nums={x.numeros} />
        </Pressable>))}
      </>}
      {onglet === 'Profil' && <>
        <Logo taille={240} />
        <Text style={s.titre}>MKOULO</Text>
        <Text style={s.texte}>Maintenance Informatique & Electronique{'\n'}Propriétaire : Djibrilla Abdoul-Magid</Text>
        <Text style={s.texte}>Tirages enregistrés sur ce téléphone : {hist?.length || 0}</Text>
      </>}
      {occupe && <ActivityIndicator color={C.blanc} />}
    </ScrollView>
    {!!erreur && <Text onPress={() => appeler(lire)} style={[s.texte, { backgroundColor:'#8A3B3B', color:C.blanc }]}>
      {erreur} Toucher pour réessayer.</Text>}
    <View style={{ flexDirection:'row', backgroundColor:C.carte, padding:6, gap:4 }}>
      {Object.entries(ONGLETS).map(([nom, icone]) => (
        <Pressable key={nom} accessibilityRole="tab" onPress={() => setOnglet(nom)}
          style={{ flex:1, alignItems:'center', paddingVertical:8, borderRadius:16,
            backgroundColor: onglet === nom ? C.olive : 'transparent' }}>
          <Ionicons name={icone} size={22} color={C.blanc} />
          <Text style={{ color:C.blanc, fontSize:11 }}>{nom}</Text>
        </Pressable>))}
    </View>
  </View>);
}
