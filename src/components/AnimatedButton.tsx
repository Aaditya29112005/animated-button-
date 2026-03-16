import React, { useRef, useCallback, useEffect } from 'react';
import {
    Animated,
    Pressable,
    StyleSheet,
    Text,
    View,
    ViewStyle,
    TextStyle,
    useWindowDimensions,
    Platform,
    Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface AnimatedButtonProps {
    title?: string;
    onPress?: () => void;
}

/**
 * AnimatedButton - A high-fidelity animated button matching the reference recording.
 *
 * Features:
 * - Pill shape with dark navy gradient (lighter at top, darker at bottom).
 * - Very subtle shimmer sweep across the top surface.
 * - Gentle scale-down + slight brightening on press.
 * - Built with React Native's Animated API (no reanimated).
 */
const AnimatedButton: React.FC<AnimatedButtonProps> = ({
    title = 'Get in touch',
    onPress,
}) => {
    const { width: screenWidth } = useWindowDimensions();

    // Animated values
    const scale = useRef(new Animated.Value(1)).current;
    const pressOpacity = useRef(new Animated.Value(0)).current;

    // Shimmer animation value - subtle horizontal sweep
    const shimmerValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Smooth infinite loop for the shimmer sweep
        Animated.loop(
            Animated.timing(shimmerValue, {
                toValue: 1,
                duration: 2500,
                easing: Easing.linear,
                useNativeDriver: true,
            }),
        ).start();
    }, [shimmerValue]);

    // Shimmer translates horizontally from left to right across the button
    const shimmerTranslateX = shimmerValue.interpolate({
        inputRange: [0, 1],
        outputRange: [-250, 250],
    });

    // Shimmer fades in and out smoothly
    const shimmerOpacity = shimmerValue.interpolate({
        inputRange: [0, 0.15, 0.35, 0.65, 0.85, 1],
        outputRange: [0, 0, 0.25, 0.25, 0, 0],
    });

    const buttonMaxWidth = Math.min(screenWidth * 0.45, 200);

    const handlePressIn = useCallback(() => {
        Animated.parallel([
            Animated.spring(scale, {
                toValue: 0.96,
                useNativeDriver: true,
                friction: 8,
                tension: 100,
            }),
            Animated.timing(pressOpacity, {
                toValue: 1,
                duration: 150,
                useNativeDriver: true,
            }),
        ]).start();
    }, [scale, pressOpacity]);

    const handlePressOut = useCallback(() => {
        Animated.parallel([
            Animated.spring(scale, {
                toValue: 1,
                useNativeDriver: true,
                friction: 7,
                tension: 100,
            }),
            Animated.timing(pressOpacity, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start();
    }, [scale, pressOpacity]);

    return (
        <View style={[styles.wrapper, { maxWidth: buttonMaxWidth }]}>
            <Pressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={styles.pressable}>
                <Animated.View
                    style={[
                        styles.buttonOuter,
                        {
                            transform: [{ scale }],
                        },
                    ]}>
                    {/* Main Button Surface */}
                    <LinearGradient
                        colors={['#4a6d96', '#344e72', '#1e3460']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0.3, y: 1 }}
                        style={styles.gradientBase}>

                        {/* Subtle Shimmer Sweep - horizontal, very soft */}
                        <Animated.View
                            style={[
                                styles.shimmerContainer,
                                {
                                    opacity: shimmerOpacity,
                                    transform: [
                                        { translateX: shimmerTranslateX },
                                    ],
                                },
                            ]}>
                            <LinearGradient
                                colors={[
                                    'rgba(255, 255, 255, 0)',
                                    'rgba(255, 255, 255, 0.08)',
                                    'rgba(255, 255, 255, 0.18)',
                                    'rgba(255, 255, 255, 0.08)',
                                    'rgba(255, 255, 255, 0)',
                                ]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.shimmerLight}
                            />
                        </Animated.View>

                        {/* Press brightening overlay */}
                        <Animated.View
                            style={[
                                styles.pressOverlay,
                                { opacity: pressOpacity },
                            ]}
                        />

                        <Text style={styles.buttonText}>{title}</Text>
                    </LinearGradient>
                </Animated.View>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        alignSelf: 'center',
        position: 'relative',
    } as ViewStyle,

    pressable: {
        width: '100%',
    } as ViewStyle,

    buttonOuter: {
        borderRadius: 9999,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: 'rgba(0, 0, 0, 0.25)',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 6,
            },
            android: {
                elevation: 6,
            },
        }),
    } as ViewStyle,

    gradientBase: {
        height: 52,
        borderRadius: 9999,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
    } as ViewStyle,

    shimmerContainer: {
        position: 'absolute',
        width: 100,
        height: '100%',
        zIndex: 2,
    } as ViewStyle,

    shimmerLight: {
        ...StyleSheet.absoluteFillObject,
    } as ViewStyle,

    pressOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 9999,
        zIndex: 3,
    } as ViewStyle,

    buttonText: {
        fontSize: 16,
        fontFamily: Platform.OS === 'ios' ? 'Inter-SemiBold' : 'sans-serif-medium',
        fontWeight: '600',
        color: '#ffffff',
        letterSpacing: 0.3,
        zIndex: 10,
        textShadowColor: 'rgba(0, 0, 0, 0.15)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 1,
    } as TextStyle,
});

export default AnimatedButton;
