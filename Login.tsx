import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Custominput from "./CustomInput";

type LoginProps = {
    onLogin: (email: string, senha: string) => boolean;
    onIrParaCadastro: () => void;
};
function Login({ onLogin, onIrParaCadastro }: LoginProps): React.JSX.Element {
    const [email, setEmail] = React.useState('');
    const [senha, setSenha] = React.useState('');
    const [erro, setErro] = React.useState('');
    const handleEntrar = () => {
            setErro('');
        
        if (!email.trim() || !senha.trim()) {
            setErro('Por favor, preencha todos os campos');
            return;
        }
        const entrou = onLogin(email.trim(), senha);
        if (!entrou) {
            setErro('Email ou senha inválidos');
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Login</Text>
           <Custominput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Digite seu email"
            />
            <Custominput
            label="Senha"
            value={senha}
            onChangeText={setSenha}
            placeholder="Digite sua senha"
            />
            {erro ? <Text style={styles.erro}>{erro}</Text> : null}
            <Pressable style={styles.botao} onPress={handleEntrar}>
                <Text style={styles.textoBotao}>Entrar</Text>
            </Pressable>
            <Pressable onPress={onIrParaCadastro}>
                <Text style={styles.link}>Não tem uma conta? Cadastre-se</Text>
            </Pressable>
        </View>
    );
    
}
const styles = StyleSheet.create({
    container: { 
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#eaf6ff', 
        paddingHorizontal: 24,
    },
    titulo: {
        fontSize: 32,
        fontWeight: '800',
        marginBottom: 12,
        color: '#3a6ea5', 
        textAlign: 'center',
    },
    subtitulo: {
        color: '#7fa1c3',
        marginBottom: 24,
        textAlign: 'center',
        fontSize: 15,
    },
    erro: {
        color: '#5c7fa3',
        marginBottom: 10,
        textAlign: 'center',
        fontWeight: '600',
    },
    botao: {
        marginTop: 12,
        backgroundColor: '#a7d8ff', 
        paddingVertical: 14,
        paddingHorizontal: 70,
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    textoBotao: {
        color: '#1b3a57',
        fontWeight: '700',
        fontSize: 16,
        textAlign: 'center',
    },
    link: {
        color: '#0b0b0b',
        marginTop: 3,
        textAlign: 'center',
        fontWeight: '700',

    },
});
export default Login;