import { StyleSheet } from 'react-native';
import { colors } from './theme';

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: colors.bg,
        padding: 20,
        width: '100%',
    },
    topGlow: {
        position: 'absolute',
        top: -130,
        right: -90,
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: colors.bgSoft,
    },
    bottomGlow: {
        position: 'absolute',
        bottom: -150,
        left: -110,
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: '#dbe8f5',
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 16,
        color: colors.textSecondary,
        marginBottom: 16,
        lineHeight: 22,
    },
    sectionCard: {
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 18,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#0d2238',
        shadowOpacity: 0.08,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 3,
        width: '100%',
    },
    listContent: {
        paddingTop: 8,
        paddingBottom: 28,
    },
});
