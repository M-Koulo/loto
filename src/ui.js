import { useEffect, useRef } from 'react';
import { View, Text, Image, Pressable, Animated, StyleSheet } from 'react-native';

export const C = { fond:'#0B1F3A', carte:'#142C50', olive:'#708238', blanc:'#FFF', gris:'#C3CCDA' };

export const Logo = ({ taille }) => (
  <View style={{ width:taille, height:taille, borderRadius:taille/2, backgroundColor:C.blanc, alignSelf:'center',
    borderWidth:4, borderColor:C.olive, alignItems:'center', justifyContent:'center' }}>
    <Image source={require('../assets/logo.png')} resizeMode="contain"
      style={{ width:taille*0.82, height:taille*0.82 }} />
  </View>);

export const Bouton = ({ titre, onPress, off }) => (
  <Pressable accessibilityRole="button" disabled={off} onPress={onPress}
    style={({ pressed }) => [s.bouton, (off || pressed) && { opacity:0.55 }]}>
    <Text style={s.boutonTxt}>{titre}</Text>
  </Pressable>);

function Boule({ n, i }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.spring(a, { toValue:1, delay:i*450, friction:5, useNativeDriver:true }).start(); }, []);
  return (<Animated.View style={[s.boule, { opacity:a, transform:[
    { translateY:a.interpolate({ inputRange:[0,1], outputRange:[-60,0] }) }] }]}>
    <Text style={s.num}>{n}</Text>
  </Animated.View>);
}
// ordre du tirage conservé : aucun classement
export const Boules = ({ nums }) => (
  <View style={s.rangee}>{nums.map((n,i) => <Boule key={n} n={n} i={i} />)}</View>);

export const s = StyleSheet.create({
  page:{ padding:20, gap:16, flexGrow:1 },
  titre:{ color:C.blanc, fontSize:26, fontWeight:'800', textAlign:'center' },
  texte:{ color:C.gris, fontSize:15, textAlign:'center', lineHeight:22 },
  carte:{ backgroundColor:C.carte, borderRadius:22, padding:18, gap:12, elevation:5 },
  bouton:{ backgroundColor:C.olive, borderRadius:30, padding:17, alignItems:'center' },
  boutonTxt:{ color:C.blanc, fontWeight:'800', fontSize:16 },
  champ:{ backgroundColor:C.carte, color:C.blanc, borderRadius:14, padding:14 },
  rangee:{ flexDirection:'row', justifyContent:'center', gap:6 },
  boule:{ width:54, height:54, borderRadius:27, backgroundColor:C.blanc, borderWidth:6, borderColor:C.olive,
    alignItems:'center', justifyContent:'center', elevation:6 },
  num:{ color:C.fond, fontWeight:'900', fontSize:18 },
});
