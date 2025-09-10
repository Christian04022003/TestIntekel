import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '../../../components/atoms/Input'; 
import { Button } from '../../../components/atoms/Button';
import { useNavigation } from '@react-navigation/native';


export const LoginScreen: React.FC = () => {
    const insets = useSafeAreaInsets();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const navigation = useNavigation();


    // Simulación de credenciales correctas
    const CORRECT_USERNAME = 'Christian';
    const CORRECT_PASSWORD = '123';

    const handleLogin = () => {
        setErrorMessage(''); 

        if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
            setIsLoggedIn(true);
            navigation.navigate('Welcome', {username});
        } else {
            setErrorMessage('Credenciales incorrectas, intente de nuevo');
        }
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <Text style={styles.title}>Inicio de Sesión</Text>

            <Input
                placeholder="Usuario"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none" 
            />
            <Input
                placeholder="Contraseña"
                value={password}
                onChangeText={setPassword}
                secureTextEntry 
            />

            {errorMessage ? (
                <Text style={styles.errorMessage}>{errorMessage}</Text>
            ) : null}

            <Button title="Ingresar" onPress={handleLogin} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: '#E8F5E9', 
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 30,
        color: 'black',
    },
    errorMessage: {
        color: 'red',
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 15,
        fontSize: 15,
    },
});