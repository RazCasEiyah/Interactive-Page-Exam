import { useState } from 'react';
import { View, Text, TextInput, Button, Image, ScrollView, StyleSheet } from 'react-native';

const GLOBAL_FONT = 'Helvetica';
export default function App() {
  // State variables
  const [name, setName] = useState('');
  const [count, setCount] = useState(0);

  // Message based on counter
  const message =
    count > 0
      ? `${name}, you tapped ${count} times, wonderful. :]`
      : "Tap the + button to start";

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Profile Image */}
      <Image source={{ uri: 'https://64.media.tumblr.com/0524d963073c2e7d007522306639e78c/9344c42edb393795-bd/s1280x1920/c97ea176dcd22478eff24aaeda59f1d4111289f2.pnj' }} style={styles.image}/>
      {/* Input */}
      <TextInput placeholder="Enter your name" onChangeText={setName} style={styles.input}/>
      {/* Greeting */}
      <Text style={styles.text}>{name === '' ? "State your name. What brings you here?" : `Greetings, ${name}. Begin tapping the buttons below as you desire, I'll be watching.`}</Text>
      {/* Counter Message */}
      <Text style={styles.text}>{message}</Text>
      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Button title="+" onPress={() => setCount(count + 1)} />
        <Button title="-" onPress={() => setCount(count - 1)} />
        <Button title="Reset" onPress={() => setCount(0)} />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, 
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#700002',
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#f7c16f',
  },
  input: {
    width: '85%',
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#000000', 
    borderWidth: 1,
    borderColor: '#dcdcdc', 
    borderRadius: 8, 
    fontSize: 16,
    color: '#ffffff',
    fontFamily: GLOBAL_FONT,
  },
  text: { 
    fontSize: 16, 
    marginVertical: 5,
    fontWeight: '500',
    color: '#f7c16f',
    fontFamily: GLOBAL_FONT,
    textAlign: 'Center'
  },
  counterText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#4a90e2', 
    fontFamily: GLOBAL_FONT,
  },
  buttonContainer: { 
    marginTop: 20, 
    width: '85%',
    flexDirection: 'row', // Aligns buttons horizontally for a cleaner layout
    justifyContent: 'space-between',
  },
btn: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  btnActive: {
    backgroundColor: '#f7c16f', 
    borderColor: '#e5af5d',    
  },
  btnReset: {
    backgroundColor: 'transparent',
    borderColor: '#f7c16f',    
  },
  btnText: {
    fontFamily: GLOBAL_FONT,
    color: '#ffffff',           
    fontSize: 18,
    fontWeight: 'bold',
  },
  btnResetText: {
    fontFamily: GLOBAL_FONT,
    color: '#f7c16f',           
    fontSize: 16,
    fontWeight: 'bold',
  }
});