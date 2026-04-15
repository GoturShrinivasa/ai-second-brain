import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import { sendChat } from './src/services/api';

function App() {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message) return;

    try {
      setLoading(true);

      const res = await sendChat(message);

      setChat(prev => [
        ...prev,
        { user: message, bot: res.data.reply },
      ]);

      setMessage('');
    } catch (err) {
      console.error('API ERROR:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={chat}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.chatText}>
            You: {item.user} {"\n"}
            Bot: {item.bot}
          </Text>
        )}
      />

      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Ask something..."
        style={styles.input}
      />

      <Button
        title={loading ? 'Sending...' : 'Send'}
        onPress={sendMessage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
  chatText: {
    marginBottom: 10,
  },
});

export default App;