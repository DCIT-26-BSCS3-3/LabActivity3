import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  LayoutAnimation,
  UIManager,
  Platform,
  Pressable,
  Animated,
  StatusBar,
} from 'react-native';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function App() {
  const [showGameForm, setShowGameForm] = useState(false);
  const [showBookForm, setShowBookForm] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [gameName, setGameName] = useState('');
  const [gameImage, setGameImage] = useState('');
  const [bookName, setBookName] = useState('');
  const [bookImage, setBookImage] = useState('');
  const [games, setGames] = useState([]);
  const [books, setBooks] = useState([]);

  const toggleForm = (type) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (type === 'game') {
      setShowGameForm(!showGameForm);
      setShowBookForm(false);
    } else {
      setShowBookForm(!showBookForm);
      setShowGameForm(false);
    }
  };

  const handleAdd = (type) => {
    if (type === 'game' && gameName.trim() && gameImage.trim()) {
      setGames([...games, { name: gameName, image: gameImage }]);
      setGameName('');
      setGameImage('');
      setShowGameForm(false);
    }
    if (type === 'book' && bookName.trim() && bookImage.trim()) {
      setBooks([...books, { name: bookName, image: bookImage }]);
      setBookName('');
      setBookImage('');
      setShowBookForm(false);
    }
  };

  const handleDelete = (type, index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (type === 'game') {
      setGames(games.filter((_, i) => i !== index));
    } else {
      setBooks(books.filter((_, i) => i !== index));
    }
  };

  const Card = ({ item, onDelete }) => {
    const scale = useState(new Animated.Value(1))[0];

    const onPressIn = () => {
      Animated.spring(scale, {
        toValue: 0.97,
        useNativeDriver: true,
      }).start();
    };

    const onPressOut = () => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Pressable onPressIn={onPressIn} onPressOut={onPressOut}>
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
          <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
          <Text style={styles.cardTitle}>{item.name}</Text>
          <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </Animated.View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header with burger menu */}
      <View style={styles.header}>
        <Pressable onPress={() => setSidebarVisible(!sidebarVisible)}>
          <Text style={styles.menuButton}>☰</Text>
        </Pressable>
        <Text style={styles.headerTitle}>TO-DO LIST</Text>
      </View>

      {/* Sidebar */}
      {sidebarVisible && (
        <View style={styles.sidebar}>
          <Text style={styles.appTitle}>TO-DO LIST</Text>
          <Text style={styles.description}>
            Keep track of your games and books — a personal hub inspired by Steam. {'\n'}{'\n'}
            Track how many you’ve collected and plan what to play or read next.
          </Text>

          {/* Add Game */}
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
            onPress={() => toggleForm('game')}
          >
            <Text style={styles.addButtonText}>
              {showGameForm ? 'Close Game Form' : 'Add Game'}
            </Text>
          </Pressable>

          {showGameForm && (
            <View style={styles.addForm}>
              <TextInput
                style={styles.input}
                placeholder="Enter Game Name"
                placeholderTextColor="#6c7a89"
                value={gameName}
                onChangeText={setGameName}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter Image URL"
                placeholderTextColor="#6c7a89"
                value={gameImage}
                onChangeText={setGameImage}
              />
              <TouchableOpacity style={styles.saveButton} onPress={() => handleAdd('game')}>
                <Text style={styles.saveButtonText}>Save Game</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Add Book */}
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
            onPress={() => toggleForm('book')}
          >
            <Text style={styles.addButtonText}>
              {showBookForm ? 'Close Book Form' : 'Add Book'}
            </Text>
          </Pressable>

          {showBookForm && (
            <View style={styles.addForm}>
              <TextInput
                style={styles.input}
                placeholder="Enter Book Name"
                placeholderTextColor="#6c7a89"
                value={bookName}
                onChangeText={setBookName}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter Image URL"
                placeholderTextColor="#6c7a89"
                value={bookImage}
                onChangeText={setBookImage}
              />
              <TouchableOpacity style={styles.saveButton} onPress={() => handleAdd('book')}>
                <Text style={styles.saveButtonText}>Save Book</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* Main content */}
      <View style={styles.main}>
        <ScrollView>
          <Text style={styles.sectionHeader}>To Play</Text>
          <View style={styles.cardGrid}>
            {games.length === 0 ? (
              <Text style={styles.emptyText}>No games added yet.</Text>
            ) : (
              games.map((item, i) => (
                <Card key={i} item={item} onDelete={() => handleDelete('game', i)} />
              ))
            )}
          </View>

          <Text style={styles.sectionHeader}>To Read</Text>
          <View style={styles.cardGrid}>
            {books.length === 0 ? (
              <Text style={styles.emptyText}>No books added yet.</Text>
            ) : (
              books.map((item, i) => (
                <Card key={i} item={item} onDelete={() => handleDelete('book', i)} />
              ))
            )}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E141B',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0, // safe top padding
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171A21',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2A475E',
  },
  menuButton: {
    fontSize: 22,
    color: '#66C0F4',
    marginRight: 12,
  },
  headerTitle: {
    color: '#C7D5E0',
    fontWeight: 'bold',
    fontSize: 18,
  },

  sidebar: {
    position: 'absolute',
    top: Platform.OS === 'android' ? StatusBar.currentHeight + 55 : 55,
    left: 0,
    bottom: 0,
    width: 240,
    backgroundColor: '#171A21',
    padding: 14,
    borderRightWidth: 2,
    borderRightColor: '#66C0F4',
    shadowColor: '#000',
    shadowOpacity: 0.6,
    shadowRadius: 10,
    zIndex: 10,
  },

  appTitle: {
    color: '#66C0F4',
    fontWeight: '900',
    fontSize: 18,
    marginBottom: 8,
    letterSpacing: 1,
    textAlign: 'center',
  },
  description: {
    color: '#C7D5E0',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 14,
    opacity: 0.9,
  },
  addButton: {
    backgroundColor: '#1B2838',
    borderWidth: 1,
    borderColor: '#66C0F4',
    paddingVertical: 8,
    borderRadius: 6,
    marginBottom: 10,
    shadowColor: '#66C0F4',
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  addButtonPressed: {
    backgroundColor: '#2A475E',
    transform: [{ scale: 0.98 }],
  },
  addButtonText: {
    color: '#C7D5E0',
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  addForm: { width: '100%', marginTop: 8 },
  input: {
    backgroundColor: '#2A475E',
    color: '#C7D5E0',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 13,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#66C0F4',
  },
  saveButton: {
    backgroundColor: '#66C0F4',
    paddingVertical: 7,
    borderRadius: 6,
    alignItems: 'center',
  },
  saveButtonText: { color: '#1B2838', fontWeight: '700' },

  deleteButton: {
    backgroundColor: '#171A21',
    paddingVertical: 6,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#2A475E',
  },
  deleteButtonText: {
    color: '#B11226',
    fontWeight: 'bold',
    fontSize: 13,
  },

  main: {
    flex: 1,
    padding: 20,
    backgroundColor: '#1B2838',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C7D5E0',
    marginVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2A475E',
    paddingBottom: 4,
    letterSpacing: 0.5,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    width: 150,
    backgroundColor: '#2A475E',
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 5,
  },
  cardImage: {
    width: '100%',
    height: 200,
  },
  cardTitle: {
    color: '#C7D5E0',
    textAlign: 'center',
    padding: 8,
    fontWeight: '600',
  },
  emptyText: { color: '#6c7a89', textAlign: 'center', marginBottom: 20 },
});
