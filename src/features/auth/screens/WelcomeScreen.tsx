import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRoute, useNavigation } from '@react-navigation/native'; 
import { Button } from '../../../components/atoms/Button';

export const WelcomeScreen: React.FC = () => {
    const insets = useSafeAreaInsets();
    const route = useRoute();
    const navigation = useNavigation();
    
    const { username } = route.params as { username: string };

    return (
        <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <Text style={styles.welcomeText}>
                {`Bienvenido, ${username}`}
            </Text>
            <Button
                title="Ver mi perfil"
                onPress={() => navigation.navigate('Profile' as never)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#E8F5E9',
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4CAF50',
        textAlign: 'center',
        marginBottom: 20,
    },
});
