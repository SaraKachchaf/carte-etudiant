import React from 'react'; 
import { Image, StyleSheet, Text, View } from 'react-native'; 

export default function App() { 
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={require('./assets/emsi-6.png')} 
          style={styles.logo} 
          resizeMode="contain" 
        /> 
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.info}> 
          <Text style={styles.label}>Nom : <Text 
          style={styles.value}>KACHCHAF</Text></Text> 
          <Text style={styles.label}>Prénom : <Text 
          style={styles.value}>SARA</Text></Text> 
          <Text style={styles.label}>Année universitaire : <Text 
          style={styles.value}>2025 / 2026</Text></Text> 
        </View>
      </View>
    </View>
  ); 
} 

const styles = StyleSheet.create({ 
  container: { 
    flex: 1,                 
    backgroundColor: '#f6f7fb', 
    justifyContent: 'center',  
    alignItems: 'center',      
    padding: 20,
  }, 
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  infoSection: {
    width: '100%',
    alignItems: 'center',
  },
  logo: { 
    width: 200, 
    height: 200, 
  }, 
  schoolName: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#1f2937', 
    marginLeft: 12,       
    letterSpacing: 1,},
  info: { 
    alignItems: 'flex-start', 
  }, 
  label: { 
    fontSize: 16, 
    color: '#6b7280', 
    fontWeight: '500', 
    marginBottom: 6,
  }, 
  value: { 
    fontSize: 17, 
    color: '#111827', 
    fontWeight: 'bold', 
  }, 
});