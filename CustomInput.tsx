import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
type CustomInputProps = {
    label: string;
    value: string;
    onChangeText: (texto: string) => void;
    placeholder?: string;
    secureTextEntry?: boolean;
};
//componetização: criamos um inout reutilizavel para evitar repetir layout e estilo
//As informações que mudam (label,valor,placeholder)chegqm por props
function CustomInput({ 
    label, 
    value, 
    onChangeText, 
    placeholder, 
    secureTextEntry = false,
}: CustomInputProps) :React.JSX.Element {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor="#647488"
                secureTextEntry={secureTextEntry}
                autoCapitalize="none"
            />
        </View>
    )
    };
const styles = StyleSheet.create({
    container: {
        marginBottom: 16,   

    },
    label: {
        marginBottom: 4,
        color: '#3a6ea5',
        fontWeight: '600',

    },
    input: {
        backgroundColor: '#eaf6ff',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        color: '#3a6ea5',
        borderWidth: 1,
        borderColor: '#3a6ea5',
    }
})
    export default CustomInput;