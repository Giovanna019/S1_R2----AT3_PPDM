import { SafeAreaView } from "react-native-safe-area-context";

export default function Contato() {
  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>Contato</Text>

      <View style={styles.card}>
        <Text style={styles.item}>Telefone: (19) 98904-4551</Text>
        <Text style={styles.item}>WhatsApp:(19) 98904-4551 </Text>
        <Text style={styles.item}>Endereço:AV Amazonas-Sumaré- São Paulo - SP</Text>
        <Text style={styles.item}>CNPJ: 12.345.678/9101-10</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:"center",
    backgroundColor:"#f2f2f2",
    padding:20
  },
  titulo:{
    fontSize:24,
    fontWeight:"bold",
    marginBottom:15
  },
  card:{
    width:"100%",
    borderWidth:1,
    borderRadius:8,
    padding:20,
    backgroundColor:"#fff",
    shadowColor:"#000",
    shadowOffset:{ width:0, height:2 },
    shadowOpacity:0.1,
    shadowRadius:3,
    elevation:2
  },
  item:{
    marginBottom:8,
    fontSize:16
  }
});