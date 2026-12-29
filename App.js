import React, { useMemo, useState } from "react";
import { SafeAreaView, View, Text, Pressable, ScrollView, StyleSheet, TextInput, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";

const demoTracks = [
  { id: "1", title: "Midnight Drive", artist: "Nova Lane", duration: "3:42", genre: "Electronic" },
  { id: "2", title: "Golden Hour", artist: "The Coastline", duration: "4:08", genre: "Indie" },
  { id: "3", title: "City Lights", artist: "Ari Sol", duration: "2:56", genre: "Pop" },
  { id: "4", title: "Slow Motion", artist: "Mika June", duration: "3:31", genre: "R&B" },
];

export default function App() {
  const [tab, setTab] = useState("Home");
  const [tracks] = useState(demoTracks);
  const [current, setCurrent] = useState(demoTracks[0]);
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState(["1", "3"]);
  const [query, setQuery] = useState("");
  const [premium, setPremium] = useState(false);

  const visibleTracks = useMemo(() => tracks.filter(t =>
    (t.title + t.artist + t.genre).toLowerCase().includes(query.toLowerCase())
  ), [tracks, query]);

  const chooseTrack = (track) => { setCurrent(track); setPlaying(true); };
  const toggleSaved = (id) => setSaved(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar style="light" />
      <View style={s.header}>
        <View><Text style={s.brand}>MusicCash</Text><Text style={s.tag}>LISTEN • DISCOVER • SUPPORT ARTISTS</Text></View>
        <View style={s.avatar}><Text style={s.avatarText}>MC</Text></View>
      </View>
      <View style={s.tabs}>
        {["Home", "Library", "Premium", "Admin"].map(x =>
          <Pressable key={x} onPress={() => setTab(x)} style={[s.tab, tab === x && s.activeTab]}>
            <Text style={[s.tabText, tab === x && s.activeTabText]}>{x}</Text>
          </Pressable>
        )}
      </View>
      <ScrollView contentContainerStyle={s.content}>
        {tab === "Home" && <>
          <View style={s.hero}>
            <Text style={s.eyebrow}>YOUR SOUNDTRACK STARTS HERE</Text>
            <Text style={s.heroTitle}>Find your{'\n'}next favourite.</Text>
            <Text style={s.sub}>Explore independent artists and build a library that feels like you.</Text>
            <Pressable style={s.primary} onPress={() => setTab("Library")}><Text style={s.primaryText}>Explore music  →</Text></Pressable>
          </View>
          <Text style={s.section}>Featured tracks</Text>
          <TextInput value={query} onChangeText={setQuery} placeholder="Search songs, artists or genres" placeholderTextColor="#85859a" style={s.search}/>
          {visibleTracks.map(t => <TrackRow key={t.id} track={t} current={current} saved={saved.includes(t.id)} onPlay={() => chooseTrack(t)} onSave={() => toggleSaved(t.id)} />)}
          <AdBanner />

        </>}
        {tab === "Library" && <>
          <Text style={s.pageTitle}>Your library</Text><Text style={s.sub}>Saved tracks and playlists.</Text>
          <Text style={s.section}>Liked songs · {saved.length}</Text>
          {tracks.filter(t => saved.includes(t.id)).map(t => <TrackRow key={t.id} track={t} current={current} saved onPlay={() => chooseTrack(t)} onSave={() => toggleSaved(t.id)} />)}
          <View style={s.card}><Text style={s.cardTitle}>Weekend Mix</Text><Text style={s.muted}>A starter playlist • 4 tracks</Text><Pressable onPress={() => chooseTrack(tracks[0])}><Text style={s.link}>Play playlist →</Text></Pressable></View>
          <AdBanner />

        </>}
        {tab === "Premium" && <>
          <Text style={s.pageTitle}>MusicCash Premium</Text><Text style={s.sub}>More listening. Fewer interruptions.</Text>
          <View style={s.premiumCard}><Text style={s.premiumBadge}>PREMIUM</Text><Text style={s.price}>$5.99<Text style={s.priceSmall}> / month*</Text></Text><Text style={s.premiumFeature}>✓ Ad-free listening</Text><Text style={s.premiumFeature}>✓ Support independent artists</Text><Text style={s.premiumFeature}>✓ Premium playlists</Text><Text style={s.premiumFeature}>✓ Early access to new releases</Text><Pressable style={s.primary} onPress={() => Alert.alert("Subscription setup needed", "Connect Apple In-App Purchase and Google Play Billing before accepting payments.")}><Text style={s.primaryText}>{premium ? "Premium active (demo)" : "Choose Premium"}</Text></Pressable><Text style={s.tiny}>*Illustrative price only. Store pricing and tax may vary.</Text></View>
        </>}
        {tab === "Admin" && <>
          <Text style={s.pageTitle}>Admin overview</Text><Text style={s.sub}>Demo dashboard · sample figures only</Text>
          <View style={s.stats}><Stat label="Monthly revenue" value="$0.00"/><Stat label="Active subscribers" value="0"/></View>
          <View style={s.stats}><Stat label="Ad impressions" value="0"/><Stat label="Artist payouts" value="$0.00"/></View>
          <View style={s.card}><Text style={s.cardTitle}>Revenue channels</Text><Text style={s.muted}>Advertising · Subscriptions · Artist promotion</Text><Text style={s.tiny}>Connect a secure backend and verified ad / payment providers to show real figures.</Text></View>
          <View style={s.card}><Text style={s.cardTitle}>Admin security</Text><Text style={s.muted}>This screen is a visual prototype. Add authenticated admin roles before launch.</Text></View>
        </>}
      </ScrollView>
      <View style={s.player}>
        <View style={s.cover}><Text style={s.coverText}>♫</Text></View>
        <View style={{flex:1}}><Text style={s.now}>{current.title}</Text><Text style={s.artist}>{current.artist}</Text></View>
        <Pressable onPress={() => setPlaying(!playing)} style={s.play}><Text style={s.playText}>{playing ? "Ⅱ" : "▶"}</Text></Pressable>
      </View>
      <Text style={s.footer}>MusicCash demo · Licensed music only</Text>
    </SafeAreaView>
  );
}

function TrackRow({ track, current, saved, onPlay, onSave }) {
  return <View style={s.track}>
    <Pressable style={s.trackMain} onPress={onPlay}><View style={s.trackArt}><Text style={s.trackNote}>♫</Text></View><View style={{flex:1}}><Text style={s.trackTitle}>{track.title}</Text><Text style={s.artist}>{track.artist} · {track.genre}</Text></View><Text style={s.duration}>{track.duration}</Text></Pressable>
    <Pressable onPress={onSave} style={s.heart}><Text style={{color:saved ? "#b8a2ff" : "#85859a"}}>{saved ? "♥" : "♡"}</Text></Pressable>
  </View>;
}
function Stat({label,value}) { return <View style={s.stat}><Text style={s.statValue}>{value}</Text><Text style={s.muted}>{label}</Text></View>; }

function AdBanner() {
  return <View style={s.ad}>
    <View style={s.adTop}><Text style={s.adLabel}>ADVERTISEMENT</Text><Text style={s.adSponsored}>SPONSORED</Text></View>
    <Text style={s.adTitle}>A place for brands that fit your sound.</Text>
    <Text style={s.adCopy}>This is a sample display-ad placement. Connect an ad network to serve live campaigns and earn revenue.</Text>
    <View style={s.adAction}><Text style={s.adActionText}>Ad placement preview</Text></View>
  </View>;
}

const s = StyleSheet.create({
 safe:{flex:1,backgroundColor:"#090912"},header:{paddingHorizontal:20,paddingTop:12,paddingBottom:16,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
 brand:{color:"#fff",fontSize:27,fontWeight:"900",letterSpacing:-1},tag:{color:"#9995b5",fontSize:8,letterSpacing:1.5,marginTop:3},avatar:{width:38,height:38,borderRadius:14,backgroundColor:"#29213f",alignItems:"center",justifyContent:"center"},avatarText:{color:"#d7caff",fontWeight:"800"},
 tabs:{flexDirection:"row",marginHorizontal:16,backgroundColor:"#151521",padding:4,borderRadius:14},tab:{flex:1,paddingVertical:10,alignItems:"center",borderRadius:11},activeTab:{backgroundColor:"#7655d9"},tabText:{color:"#aaa6bc",fontSize:12,fontWeight:"700"},activeTabText:{color:"#fff"},
 content:{padding:18,paddingBottom:20},hero:{backgroundColor:"#21183b",borderRadius:24,padding:22,marginBottom:25,borderWidth:1,borderColor:"#49366f"},eyebrow:{color:"#c4b1ff",fontSize:9,fontWeight:"800",letterSpacing:1.5},heroTitle:{color:"#fff",fontSize:37,fontWeight:"900",lineHeight:40,marginTop:12},sub:{color:"#aaa6bc",fontSize:13,lineHeight:19,marginTop:8},primary:{backgroundColor:"#9a7aff",paddingVertical:13,paddingHorizontal:18,borderRadius:13,alignSelf:"flex-start",marginTop:18},primaryText:{color:"#171126",fontWeight:"900",fontSize:13},section:{color:"#fff",fontSize:18,fontWeight:"800",marginBottom:12,marginTop:8},search:{backgroundColor:"#171722",borderRadius:12,padding:13,color:"#fff",marginBottom:12,borderWidth:1,borderColor:"#29283a"},
 track:{flexDirection:"row",alignItems:"center",paddingVertical:10,borderBottomWidth:1,borderBottomColor:"#20202d"},trackMain:{flex:1,flexDirection:"row",alignItems:"center"},trackArt:{width:44,height:44,borderRadius:12,backgroundColor:"#30244e",alignItems:"center",justifyContent:"center",marginRight:12},trackNote:{color:"#c8b7ff",fontSize:22},trackTitle:{color:"#fff",fontWeight:"800",fontSize:13},artist:{color:"#9692a8",fontSize:11,marginTop:4},duration:{color:"#858197",fontSize:10,marginRight:8},heart:{padding:10,fontSize:20},
 ad:{marginTop:22,padding:16,borderRadius:16,backgroundColor:"#171722",borderWidth:1,borderColor:"#343044"},adTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},adLabel:{color:"#bba7ff",fontSize:9,fontWeight:"900",letterSpacing:1.4},adSponsored:{color:"#8d89a0",fontSize:8,fontWeight:"800",letterSpacing:1},adTitle:{color:"#fff",fontWeight:"800",marginTop:8},adCopy:{color:"#9b97aa",fontSize:11,marginTop:5,lineHeight:16},adAction:{marginTop:12,alignSelf:"flex-start",paddingVertical:7,paddingHorizontal:10,borderRadius:8,backgroundColor:"#29233b"},adActionText:{color:"#c7b7ff",fontSize:9,fontWeight:"800"},
 pageTitle:{color:"#fff",fontSize:28,fontWeight:"900",marginTop:8},card:{backgroundColor:"#171722",borderRadius:17,padding:17,marginTop:14,borderWidth:1,borderColor:"#2b293b"},cardTitle:{color:"#fff",fontSize:15,fontWeight:"800",marginBottom:7},muted:{color:"#9b97aa",fontSize:11,lineHeight:17},link:{color:"#bba7ff",fontWeight:"800",marginTop:12},
 premiumCard:{backgroundColor:"#21183b",borderRadius:22,padding:22,marginTop:22,borderWidth:1,borderColor:"#604b91"},premiumBadge:{color:"#cbbcff",fontSize:10,fontWeight:"900",letterSpacing:2},price:{color:"#fff",fontSize:36,fontWeight:"900",marginVertical:12},priceSmall:{fontSize:12,color:"#aaa6bc",fontWeight:"500"},premiumFeature:{color:"#e8e3f7",fontSize:13,marginVertical:7},tiny:{color:"#817b98",fontSize:9,marginTop:12,lineHeight:14},
 stats:{flexDirection:"row",gap:10,marginTop:14},stat:{flex:1,backgroundColor:"#171722",padding:16,borderRadius:15},statValue:{color:"#fff",fontSize:22,fontWeight:"900",marginBottom:6},
 player:{marginHorizontal:14,marginBottom:7,backgroundColor:"#211b31",borderRadius:16,padding:10,flexDirection:"row",alignItems:"center",borderWidth:1,borderColor:"#45345f"},cover:{width:38,height:38,borderRadius:10,backgroundColor:"#604b91",alignItems:"center",justifyContent:"center",marginRight:10},coverText:{color:"#fff",fontSize:22},now:{color:"#fff",fontWeight:"800",fontSize:12},play:{width:36,height:36,borderRadius:18,backgroundColor:"#a88bff",alignItems:"center",justifyContent:"center"},playText:{color:"#171126",fontWeight:"900",fontSize:16},footer:{color:"#666276",fontSize:9,textAlign:"center",paddingBottom:6}
});