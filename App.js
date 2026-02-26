import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button } from 'react-native';
import { ScrollView } from 'react-native';

export default function App() {
  return (

    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.texto}>My first app</Text>   {/*  */}
        <Text style={ styles.texto }>Wellcome</Text>
        
        <Image
          source={{ uri: "https://static.wikitide.net/deathbattlewiki/d/df/Portrait.killuazoldyck.png" }}
          style={{ width: 200, height: 200 }} />
        
        <Text style={ styles.texto } >Hello</Text>
        <StatusBar style="auto" />
        
        
        
          <Image
            source={require("./assets/image.png")}
            style={styles.image} />
          <Text style={ styles.texto }>Hello</Text>

          <Image
            source={require("./assets/image.png")}
            style={styles.image} />

            <Text style={ styles.texto } >Hello</Text>
            <Image  
            source={require("./assets/image.png")}
            style={styles.image}/>

            <Text style={ styles.texto }>Hello</Text>
            <Image
              source={{uri: "https://static.wikitide.net/deathbattlewiki/d/df/Portrait.killuazoldyck.png"}}
              style={{width: 200, height:200}}
            />

            
            
        </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000ff',
    alignItems: 'center',
    justifyContent: 'center',
    

  },

  texto: {
    fontSize: 30,
    color: 'white',
  },

  image: {
    width: 200,
    height: 200,
  }
});
