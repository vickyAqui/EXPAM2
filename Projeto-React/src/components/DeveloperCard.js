import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '../styles/theme';

export function DeveloperCard({ nome, imagem }) {
    return (
        <View style={localStyles.card}>
            <Image source={{ uri: imagem }} style={localStyles.image} />
            <Text style={localStyles.name}>{nome}</Text>
        </View>
    );
}

const localStyles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.border,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        shadowColor: '#10233a',
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 2,
    },
    image: {
        width: 62,
        height: 62,
        borderRadius: 31,
        borderWidth: 2,
        borderColor: '#edf4fb',
    },
    name: {
        fontSize: 17,
        color: colors.textPrimary,
        fontWeight: '600',
    },
});
