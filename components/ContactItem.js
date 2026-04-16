import { View, Text, StyleSheet } from 'react-native';

export const ContactItem = ({ item }) => {
  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatar}>
          {item.nombre.charAt(0).toUpperCase()}
        </Text>
      </View>

      <View>
        <Text style={styles.nombre}>{item.nombre}</Text>
        <Text>{item.telefono}</Text>
        {item.email && <Text>{item.email}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatar: {
    fontWeight: 'bold',
  },
  nombre: {
    fontWeight: 'bold',
  },
});
