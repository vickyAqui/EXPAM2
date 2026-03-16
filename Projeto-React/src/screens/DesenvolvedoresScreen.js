import { FlatList, SafeAreaView, Text, View } from 'react-native';
import { DeveloperCard } from '../components/DeveloperCard';
import { desenvolvedores } from '../data/desenvolvedores';
import { styles } from '../styles/commonStyles';

export function DesenvolvedoresScreen() {
    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.topGlow} />
            <View style={styles.bottomGlow} />
            <View style={styles.sectionCard}>
                <Text style={styles.title}>Desenvolvedores</Text>
                <Text style={styles.subtitle}>Equipe responsavel pela construcao do app</Text>
            </View>
            <FlatList
                contentContainerStyle={styles.listContent}
                data={desenvolvedores}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <DeveloperCard nome={item.nome} imagem={item.imagem} />}
            />
        </SafeAreaView>
    );
}
