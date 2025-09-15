import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import {LoginScreen} from '../features/auth/screens/LoginScreen';
import {WelcomeScreen} from '../features/auth/screens/WelcomeScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';

const Stack = createNativeStackNavigator();

function AppNavigator(){
    return(
        <NavigationContainer>
            <Stack.Navigator >
                <Stack.Screen name={"Login"} component={LoginScreen}/>
                <Stack.Screen name={"Welcome"} component={WelcomeScreen}/>
                <Stack.Screen name={"Profile"} component={ProfileScreen}/>

            </Stack.Navigator>
        </NavigationContainer>

    )
}

export default AppNavigator;
