import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import {LoginScreen} from '../features/auth/screens/LoginScreen'
import {WelcomeScreen} from '../features/auth/screens/WelcomeScreen'

const Stack = createNativeStackNavigator();

function AppNavigator(){
    return(
        <NavigationContainer>
            <Stack.Navigator >
                <Stack.Screen name={"Login"} component={LoginScreen}/>
                <Stack.Screen name={"Welcome"} component={WelcomeScreen}/>

            </Stack.Navigator>
        </NavigationContainer>

    )
}

export default AppNavigator;
