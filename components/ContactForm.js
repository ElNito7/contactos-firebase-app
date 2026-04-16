import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export const ContactForm = ({
  nombre,
  telefono,
  email,
  setNombre,
  setTelefono,
  setEmail,
  onSubmit,
  loading,
}) => {
   return (
    <View style={styles.formulario}>
      <Text style={styles.labelFormulario}>Agregar Nuevo Contacto</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre completo *"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Teléfono *"
        value={telefono}
        onChangeText={setTelefono}
        keyboardType="phone-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="Email (opcional)"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={[styles.boton, loading && styles.botonDeshabilitado]}
        onPress={onSubmit}
        disabled={loading}
      >
        {loading ? (
          <View style={styles.botonCargando}>
            <ActivityIndicator color="#1A1A1A" size="small" />
            <Text style={styles.textoBotonCargando}>Guardando...</Text>
          </View>
        ) : (
          <Text style={styles.textoBoton}>Guardar Contacto</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  formulario: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    padding: 20,
    borderRadius: 12,
  },
  labelFormulario: {
    fontSize: 18,
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  boton: {
    backgroundColor: '#FDB813',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  botonDeshabilitado: {
    opacity: 0.7,
  },
  textoBoton: {
    fontWeight: 'bold',
  },
  botonCargando: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textoBotonCargando: {
    marginLeft: 10,
    color: '#1A1A1A',
    fontSize: 16,
    fontWeight: '600',
  },
});