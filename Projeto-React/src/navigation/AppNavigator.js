import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { TarefasScreen } from '../screens/TarefasScreen';
import { DesenvolvedoresScreen } from '../screens/DesenvolvedoresScreen';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                    headerStyle: { backgroundColor: '#10233a' },
                    headerTintColor: '#ffffff',
                    headerShadowVisible: false,
                    headerTitleStyle: {
                        fontWeight: '700',
                        letterSpacing: 0.3,
                    },
                    contentStyle: { backgroundColor: '#f3f7fb' },
                }}
            >
                <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Tarefas" component={TarefasScreen} />
                <Stack.Screen name="Desenvolvedores" component={DesenvolvedoresScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
