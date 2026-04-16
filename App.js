import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Alert,
  ActivityIndicator,
  StyleSheet,
  Switch,
} from 'react-native';

import { ContactForm } from './components/ContactForm';
import { ContactItem } from './components/ContactItem';
import { getContactos, createContacto } from './services/contactService';

export default function App() {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');

  const [contactos, setContactos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [soloConEmail, setSoloConEmail] = useState(false);

  const loadContactos = async (filtroEmail = false) => {
    setLoading(true);
    try {
      const data = await getContactos(filtroEmail);
      setContactos(data);
    } catch (e) {
      console.error(e); 
      Alert.alert('Error', 'No se pudieron cargar los contactos');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!nombre.trim() || !telefono.trim()) {
      Alert.alert('Error', 'Completa los campos requeridos');
      return;
    }

    setSaving(true);
    try {
      await createContacto({ nombre, telefono, email });

      setNombre('');
      setTelefono('');
      setEmail('');

      await loadContactos(soloConEmail);
    } catch (e) {
      console.error(e); 
      Alert.alert('Error', e.message);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    loadContactos(soloConEmail);
  }, [soloConEmail]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contactos</Text>

      <ContactForm
        nombre={nombre}
        telefono={telefono}
        email={email}
        setNombre={setNombre}
        setTelefono={setTelefono}
        setEmail={setEmail}
        onSubmit={handleSubmit}
        loading={saving}
      />

      {/* HEADER LISTA + FILTRO */}
      <View style={styles.headerLista}>
        <View style={styles.filtroContainer}>
          <Text style={styles.textoFiltro}>Solo con email</Text>
          <Switch
            value={soloConEmail}
            onValueChange={(valor) => setSoloConEmail(valor)}
            trackColor={{ false: '#E0E0E0', true: '#FFD54F' }}
            thumbColor={soloConEmail ? '#FDB813' : '#f4f3f4'}
          />
        </View>
      </View>

      {loading ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          data={contactos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ContactItem item={item} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 10,
  },
});