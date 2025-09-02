import React, { useState, useEffect,useMemo } from 'react';
import { View, Text } from 'react-native';
import { HometabStyle } from '../../styles';
import { useTranslation } from 'react-i18next';
import { Colors } from '../../utils';

const CountdownTimer = () => {
    const initialCountdown = 2 * 3600 + 30 * 60 + 55; // 2 hours, 30 minutes, 55 seconds
    const [countdown, setCountdown] = useState(initialCountdown);
    const HometabStyles = useMemo(() => HometabStyle(Colors), [Colors]);
    const { t } = useTranslation();
    useEffect(() => {
        const interval = setInterval(() => {
            setCountdown((prevCountdown) => {
                if (prevCountdown === 0) {
                    clearInterval(interval);
                    // You can perform any action here when the countdown reaches zero
                }
                return prevCountdown - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;

        const formattedHours = String(hours).padStart(2, '0');
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(remainingSeconds).padStart(2, '0');

        return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
    };

    return (
        <View style={HometabStyles.FlexRowSpace}>
            <Text style={[HometabStyles.settopcategoriesnine, HometabStyles.padH20]}>{t("genraltitle_1")}</Text>
            <Text style={[HometabStyles.settopcategoriesnine, HometabStyles.padH20]}>{formatTime(countdown)} </Text>
        </View>
    );
};
export default CountdownTimer;
