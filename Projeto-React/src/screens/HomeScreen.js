import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AppButton } from '../components/AppButton';
import { styles } from '../styles/commonStyles';

export function HomeScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.screen}>
            <StatusBar style="dark" />
            <View style={styles.topGlow} />
            <View style={styles.bottomGlow} />
            <View style={localStyles.content}>
                <View style={styles.sectionCard}>
                    <Text style={styles.title}>Home</Text>
                    <Text style={styles.subtitle}>Escolha uma tela para navegar</Text>
                </View>

                <AppButton
                    title="Ir para Tarefas"
                    variant="primary"
                    onPress={() => navigation.navigate('Tarefas')}
                />

                <AppButton
                    title="Ir para Desenvolvedores"
                    variant="secondary"
                    onPress={() => navigation.navigate('Desenvolvedores')}
                />

                <AppButton
                    title="Sair"
                    variant="outline"
                    onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Login' }] })}
                />
            </View>
        </SafeAreaView>
    );
}

const localStyles = StyleSheet.create({
    content: {
        flex: 1,
        justifyContent: 'center',
        gap: 4,
    },
});
