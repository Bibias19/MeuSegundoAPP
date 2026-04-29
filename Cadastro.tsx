import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Usuario } from "./App";
import Custominput from "./CustomInput";
 type CadastroProps = {
    onCadastro: (usuario: Usuario) => void;
    onVoltarLogin: () => void;
};
function Cadastro({
     onCadastro, 
     onVoltarLogin }:
     CadastroProps): React.JSX.Element {
        const [nome, setNome] = useState('');
        const [email, setEmail] = useState('');
        const [senha, setSenha] = useState('');
        //mensagens de feedback visual para o usuário
        const [erro, setErro] = useState('');
        const [sucesso, setSucesso] = useState('');

        const validarFormulario = (): boolean => {
            if (!nome.trim() || !email.trim() || !senha.trim()) {
                setErro('Por favor, preencha todos os campos');
                return false;
            }
            if(!email.includes('@')) {
                setErro('O email deve conter um @');
                return false;
            }
            if (senha.length < 6) {
                setErro('A senha deve conter pelo menos 6 caracteres');
                return false;
            }
            return true;
        };
        const handleCadastrar = () => {
            setErro('');
            setSucesso('');
            if (!validarFormulario()) {
                return;
            }     
            onCadastro({ nome: nome.trim(), email: email.trim(), senha });
            setSucesso('Cadastro realizado com sucesso! Voltando para login...');
            setTimeout(() => {
                onVoltarLogin();
            }, 900);
    };
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Cadastro</Text>
            <Text style={styles.subtitulo}>Crie sua conta para acessar o aplicativo</Text>
             <Custominput
            label="Nome"
            value={nome}
            onChangeText={setNome}
            placeholder="Digite seu nome"
            />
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
            secureTextEntry
            />
            {erro ? <Text style={styles.erro}>{erro}</Text> : null}
            {sucesso ? <Text style={styles.sucesso}>{sucesso}</Text> : null}

            <Pressable style={styles.botao} onPress={handleCadastrar}>
                <Text style={styles.textoBotao}>Cadastrar</Text>
            </Pressable>
            
            <Pressable onPress={onVoltarLogin}>
                <Text style={styles.link}>Já tem uma conta? Voltar para login</Text>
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

    },
    sucesso: {
        color: '#2e8b57',
        marginBottom: 10,
        textAlign: 'center',
        fontWeight: '600',
    },
    botao: {
        backgroundColor: '#3a6ea5',
        paddingVertical: 12,
        borderRadius: 8,
        paddingHorizontal: 70,
    },
    textoBotao: {
        color: '#ffffff',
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
export default Cadastro;