import { useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AppButton } from '../components/AppButton';
import { styles } from '../styles/commonStyles';
import { colors } from '../styles/theme';

export function LoginScreen({ navigation }) {
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');

    function entrar() {
        if (usuario === 'admin' && senha === 'admin') {
            navigation.reset({
                index: 0,
                routes: [{ name: 'Home' }],
            });
            return;
        }

        Alert.alert('Acesso negado', 'Usuario ou senha invalidos. Use admin/admin.');
    }

    return (
        <SafeAreaView style={styles.screen}>
            <StatusBar style="dark" />
            <View style={styles.topGlow} />
            <View style={styles.bottomGlow} />
            <View style={localStyles.loginCard}>
                <Text style={styles.title}>Login</Text>
                <Text style={styles.subtitle}>Entre para acessar o aplicativo</Text>

                <TextInput
                    value={usuario}
                    onChangeText={setUsuario}
                    placeholder="Usuario"
                    autoCapitalize="none"
                    style={localStyles.input}
                />

                <TextInput
                    value={senha}
                    onChangeText={setSenha}
                    placeholder="Senha"
                    secureTextEntry
                    autoCapitalize="none"
                    style={localStyles.input}
                />

                <AppButton title="Entrar" onPress={entrar} variant="primary" />
            </View>
        </SafeAreaView>
    );
}

const localStyles = StyleSheet.create({
    loginCard: {
        marginTop: 76,
        backgroundColor: colors.card,
        borderRadius: 22,
        padding: 22,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#10233a',
        shadowOpacity: 0.1,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 4,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.borderInput,
        borderRadius: 14,
        paddingHorizontal: 15,
        paddingVertical: 13,
        fontSize: 16,
        marginBottom: 13,
        backgroundColor: '#f9fcff',
    },
});
