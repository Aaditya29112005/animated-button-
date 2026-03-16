import React from 'react';
import {
    StyleSheet,
    View,
    StatusBar,
    Alert,
    SafeAreaView,
} from 'react-native';
import AnimatedButton from './src/components/AnimatedButton';

const App: React.FC = () => {
    const handlePress = () => {
        Alert.alert("");
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#f0f2f5" />
            <View style={styles.container}>
                <View style={styles.buttonWrapper}>
                    <AnimatedButton title="Get in touch" onPress={handlePress} />
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f0f2f5',
    },
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    buttonWrapper: {
        width: '100%',
        alignItems: 'center',
    },
});

export default App;
