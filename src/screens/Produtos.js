import { View, Text, Pressable, Alert, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Produtos() {

  const produtos = [
    { nome: "Camiseta Básica", preco: 50 },
    { nome: "Calça Jeans", preco: 120 },
    { nome: "Tênis Esportivo", preco: 200 },
    { nome: "Jaqueta Casual", preco: 150 },
    { nome: "Sapato Social", preco: 180 },
  ];

  function comprar(produto) {
    Alert.alert(`${produto} adicionado ao carrinho`);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Produtos</Text>

      <ScrollView style={{ width:"100%" }}>
        {produtos.map((p, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.produtoNome}>{p.nome}</Text>
            <Text>Preço: R${p.preco} | PIX: R${Math.round(p.preco * 0.9)}</Text>
            <Pressable style={styles.botao} onPress={() => comprar(p.nome)}>
              <Text style={styles.textoBotao}>Adicionar</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:"center",
    backgroundColor:"#f2f2f2",
    padding:10
  },
  titulo:{
    fontSize:24,
    fontWeight:"bold",
    marginBottom:10
  },
  card:{
    backgroundColor:"#fff",
    padding:15,
    marginBottom:10,
    borderRadius:8,
    borderWidth:1,
    shadowColor:"#000",
    shadowOffset:{ width:0, height:2 },
    shadowOpacity:0.1,
    shadowRadius:3,
    elevation:2
  },
  produtoNome:{
    fontWeight:"bold",
    fontSize:18,
    marginBottom:5
  },
  botao:{
    backgroundColor:"#28a745",
    padding:10,
    alignItems:"center",
    marginTop:10,
    borderRadius:5
  },
  textoBotao:{
    color:"white",
    fontWeight:"bold"
  }
});