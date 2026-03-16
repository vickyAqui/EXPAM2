import { FlatList, SafeAreaView, Text, View } from 'react-native';
import { TaskCard } from '../components/TaskCard';
import { tarefas } from '../data/tarefas';
import { styles } from '../styles/commonStyles';

export function TarefasScreen() {
    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.topGlow} />
            <View style={styles.bottomGlow} />
            <View style={styles.sectionCard}>
                <Text style={styles.title}>Tarefas</Text>
                <Text style={styles.subtitle}>Organize e acompanhe o andamento da equipe</Text>
            </View>
            <FlatList
                contentContainerStyle={styles.listContent}
                data={tarefas}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <TaskCard titulo={item.titulo} status={item.status} />}
            />
        </SafeAreaView>
    );
}
