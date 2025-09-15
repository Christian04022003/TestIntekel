import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { Input } from '../atoms/Input';
import { Button } from '../atoms/Button';

interface User {
    name: string;
    email: string;
    phone: string;
    address: {
        street: string;
        city: string;
    };
}

const UserCard: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchUser = async () => {
        setLoading(true);
        setError(null);
        try {
            // Realizamos la llamada a la API
            const response = await axios.get('https://jsonplaceholder.typicode.com/users/1');
            setUser(response.data);
        } catch (err) {
            setError('No se pudo cargar la información del usuario.');
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Perfil de usuario</Text>
            
            {/* El botón se encarga de ejecutar la función fetchUser */}
            <Button title="Cargar datos del usuario" onPress={fetchUser} />

            {/* Mostramos el mensaje de carga SOLO cuando loading es true */}
            {loading && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="small" color="#007bff" />
                    <Text style={styles.loadingText}>Cargando la información... por favor espere</Text>
                </View>
            )}

            {/* Mostramos un mensaje de error si la carga falla */}
            {error && <Text style={styles.errorText}>{error}</Text>}

            {/* Mostramos la tarjeta de usuario si la información está disponible */}
            {user && (
                <View style={styles.dataContainer}>
                    <Text style={styles.label}>Nombre:</Text>
                    <Input value={user.name} editable={false} />

                    <Text style={styles.label}>Correo electrónico:</Text>
                    <Input value={user.email} editable={false} />

                    <Text style={styles.label}>Teléfono:</Text>
                    <Input value={user.phone} editable={false} />

                    <Text style={styles.label}>Dirección:</Text>
                    <Input value={`${user.address.street}, ${user.address.city}`} editable={false} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        marginHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        alignItems: 'center',
        width: '90%',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 15,
    },
    loadingText: {
        marginLeft: 10,
        color: '#007bff',
    },
    errorText: {
        color: 'red',
        marginTop: 15,
        textAlign: 'center',
    },
    dataContainer: {
        width: '100%',
        marginTop: 20,
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
        marginBottom: 5,
    },
});

export default UserCard;
