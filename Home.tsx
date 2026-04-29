import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type HomeProps = {
    nome: string;
    onLogout: () => void;
};

function Home({ nome, onLogout }: HomeProps): React.JSX.Element {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Home</Text>
            <Text style={styles.bemVindo}>Bem-vindo</Text>
            <Pressable style={styles.botao} onPress={onLogout}>
                <Text style={styles.textoBotao}>Sair</Text>
            </Pressable>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#eaf6ff', 

    },
    titulo: {
        fontSize: 32,
        fontWeight: '800',
        marginBottom: 12,
        color: '#3a6ea5',
        textAlign: 'center',
     },
    bemVindo: {
        color: '#44515d',
        marginBottom: 24,
        textAlign: 'center',
        fontSize: 17,   
    },
botao: {
    backgroundColor: '#3a6ea5',
    paddingVertical: 12,
    paddingHorizontal: 70,
    borderRadius: 12,
    alignSelf: 'center',
       
    },
    textoBotao: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 16,
        textAlign: 'center',
    },
});
export default Home;


