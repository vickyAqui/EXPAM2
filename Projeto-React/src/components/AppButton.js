import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '../styles/theme';

export function AppButton({ title, onPress, variant = 'primary' }) {
    const buttonStyle = [
        localStyles.button,
        variant === 'primary' && localStyles.primary,
        variant === 'secondary' && localStyles.secondary,
        variant === 'outline' && localStyles.outline,
    ];

    const textStyle = [
        localStyles.text,
        variant === 'outline' ? localStyles.outlineText : localStyles.fillText,
    ];

    return (
        <TouchableOpacity style={buttonStyle} onPress={onPress} activeOpacity={0.88}>
            <Text style={textStyle}>{title}</Text>
        </TouchableOpacity>
    );
}

const localStyles = StyleSheet.create({
    button: {
        marginTop: 10,
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: 'center',
    },
    primary: {
        backgroundColor: colors.primary,
        shadowColor: '#0b3e36',
        shadowOpacity: 0.18,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
        elevation: 3,
    },
    secondary: {
        backgroundColor: colors.secondary,
        shadowColor: '#1f4b90',
        shadowOpacity: 0.16,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
        elevation: 3,
    },
    outline: {
        backgroundColor: '#f9fcff',
        borderWidth: 1,
        borderColor: colors.borderInput,
    },
    text: {
        fontWeight: '700',
        fontSize: 16,
    },
    fillText: {
        color: colors.white,
    },
    outlineText: {
        color: colors.textSecondary,
    },
});
