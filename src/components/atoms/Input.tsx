import { TextInput, StyleSheet, View, TextInputProps } from 'react-native';


interface InputProps extends TextInputProps {
    label?: string;
}

export const Input: React.FC<InputProps> = ({ label, ...rest }) => {
    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                style={[styles.input, rest.style]} 
                {...rest} 
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 15,
    },
    label: {
        fontSize: 14,
        color: '#333333',
        marginBottom: 5,
    },
    input: {
        height: 40,
        width: 300,
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 10,
        backgroundColor: 'white',
        color: 'black',
    },
});