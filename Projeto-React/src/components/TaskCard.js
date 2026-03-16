import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../styles/theme';

export function TaskCard({ titulo, status }) {
    const statusStyle = getStatusStyle(status);

    return (
        <View style={localStyles.card}>
            <Text style={localStyles.title}>{titulo}</Text>
            <View style={[localStyles.badge, { backgroundColor: statusStyle.bg }]}>
                <Text style={[localStyles.status, { color: statusStyle.text }]}>{status}</Text>
            </View>
        </View>
    );
}

function getStatusStyle(status) {
    if (status === 'Concluida') {
        return { bg: colors.successBg, text: colors.successText };
    }

    if (status === 'Em andamento') {
        return { bg: colors.warningBg, text: colors.warningText };
    }

    return { bg: colors.pendingBg, text: colors.pendingText };
}

const localStyles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#10233a',
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 2,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: 10,
    },
    badge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },
    status: {
        fontSize: 12,
        fontWeight: '700',
    },
});
