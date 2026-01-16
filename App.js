import React, { Component } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import ComponenteHijo from './components/ComponenteHijo';

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      respuestaHijo: '' 
    };
  }

  manejarRespuesta = (datoRecibido) => {
    this.setState({ respuestaHijo: datoRecibido });
  };

  borrarMensaje = () => {
    this.setState({ respuestaHijo: '' });
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Comunicación Padre-Hijo</Text>

        <ComponenteHijo 
          mensajePadre="¡Hola desde el componente Padre!" 
          alResponder={this.manejarRespuesta}
        />

        {this.state.respuestaHijo !== '' && (
          <View style={styles.resultado}>
            <Text style={styles.textoRespuesta}>{this.state.respuestaHijo}</Text>
            <Button title="BORRAR MENSAJE" onPress={this.borrarMensaje} />
          </View>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  resultado: { marginTop: 20, alignItems: 'center' },
  textoRespuesta: { fontSize: 18, marginBottom: 10 }
});