import { View, Text, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home({ navigation }) {

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>NeoStore</Text>
      <Text style={styles.subtitulo}>Os Melhores Produtos Você Encontra aqui!</Text>

      <View style={styles.card}>

        <Pressable style={styles.botao} onPress={() => navigation.navigate("Produtos")}>
          <Text style={styles.textoBotao}>Produtos</Text>
        </Pressable>

        <Pressable style={styles.botao} onPress={() => navigation.navigate("Contato")}>
          <Text style={styles.textoBotao}>Contato</Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#f2f2f2"
  },
  titulo:{
    fontSize:26,
    fontWeight:"bold",
    marginBottom:5
  },
  subtitulo:{
    fontSize:16,
    marginBottom:20,
    color:"#555",
    textAlign:"center"
  },
  card:{
    width:"90%",
    borderWidth:1,
    borderRadius:8,
    padding:20,
    backgroundColor:"#ffffff",
    alignItems:"center",
    shadowColor:"#000",
    shadowOffset:{ width:0, height:2 },
    shadowOpacity:0.2,
    shadowRadius:4,
    elevation:3
  },
  botao:{
    backgroundColor:"#007BFF",
    padding:12,
    width:"100%",
    alignItems:"center",
    marginBottom:10,
    borderRadius:5
  },
  textoBotao:{
    color:"white",
    fontWeight:"bold",
    fontSize:16
  }
});