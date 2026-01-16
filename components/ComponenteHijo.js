import React, { Component } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default class ComponenteHijo extends Component {
  render() {
    const { mensajePadre, alResponder } = this.props;

    return (
      <View style={styles.contenedorHijo}>
        <Text style={styles.textoMensaje}>{mensajePadre}</Text>
        <Button
          title="RESPONDER AL PADRE"
          onPress={() => {
            if (this.props.alResponder) {
              this.props.alResponder('¡Hola desde el componente Hijo!');
            }
          }}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  contenedorHijo: {
    marginVertical: 20,
    alignItems: 'center',
  },
  textoMensaje: {
    fontSize: 18,
    marginBottom: 10,
    color: 'black',
  },
});
