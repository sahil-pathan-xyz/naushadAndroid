import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const NotificationsScreen = ({ navigation }) => {
    const [notifications, setNotifications] = useState([
        {
            id: '1',
            icon: '📢',

            title: 'New offer 20% off',
            message: 'Get 20% off on all grooming packages. Offer till 15 Aug.',
            time: '2h ago',
            hasGreenDot: false,
        },
        {
            id: '2',
            icon: '🏢',

            title: 'Booking Confirmed',
            message: 'your hair spa is booked for 12 Aug at 3:00 pm.',
            time: 'Yesterday',
            hasGreenDot: true,
        },
        {
            id: '3',
            icon: '🎁',

            title: 'Invite & Earn Rewards',
            message: 'Share the app with friends and earn free services.',
            time: '2 days ago',
            hasGreenDot: false,
        },
        {
            id: '4',
            icon: '🚫',

            title: 'Booking Cancelled',
            message: 'Your Beard Trim appointment on 10 Aug was cancelled.',
            time: '2 days ago',
            hasGreenDot: false,
        },
        {
            id: '5',
            icon: '👨‍⚕️',

            title: 'New Spa Package',
            message: 'Try our relax & rejuvenate package at 15% off.',
            time: 'Yesterday',
            hasGreenDot: true,
        },
        {
            id: '6',
            icon: '📢',

            title: 'New offer 20% off',
            message: 'Get 20% off on all grooming packages. Offer till 15 Aug.',
            time: '2h ago',
            hasGreenDot: false,
        },
        {
            id: '7',
            icon: '🎁',

            title: 'Invite & Earn Rewards',
            message: 'Share the app with friends and earn free services.',
            time: '2 days ago',
            hasGreenDot: false,
        },
    ]);

    const handleBackPress = () => {
        navigation.goBack();
    };

    const handleDeleteAll = () => {
        setNotifications([]);
    };

    const renderNotificationItem = ({ item }) => (
        <View style={styles.notificationItem}>
            <View style={[styles.iconContainer, { backgroundColor: item.iconBg }]}>
                <Text style={styles.iconText}>{item.icon}</Text>
            </View>
            <View style={styles.contentContainer}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>{item.title}</Text>
                    {item.hasGreenDot && <View style={styles.greenDot} />}
                </View>
                <Text style={styles.message}>{item.message}</Text>
                <Text style={styles.time}>{item.time}</Text>
            </View>
        </View>
    );

    const BottomNavigation = () => (
        <View style={styles.bottomBarWrap}>
            <View style={styles.bottomNav}>
                <TouchableOpacity onPress={() => navigation.navigate('HomeScreen')}>
                    <Icon name="home" size={33} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => console.log('Calendar pressed')}>
                    <Ionicons name="calendar-outline" size={33} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.fabCircle} onPress={() => console.log('Add pressed')}>
                    <Icon name="add" size={26} color="#000" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => console.log('Handshake pressed')}>
                    <MaterialCommunityIcons name="handshake-outline" size={33} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => console.log('Profile pressed')}>
                    <Ionicons name="person-outline" size={33} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#f3eaeaff" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
                    <Icon name="arrow-back-ios" size={24} color="#000000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notifications</Text>
                <TouchableOpacity onPress={handleDeleteAll} style={styles.deleteButton}>
                    <Icon name="delete-outline" size={24} color="#000000" />
                </TouchableOpacity>
            </View>

            {/* Notifications List */}
            <FlatList
                data={notifications}
                keyExtractor={(item) => item.id}
                renderItem={renderNotificationItem}
                style={styles.list}
                showsVerticalScrollIndicator={false}
            />

            {/* Bottom Navigation */}
            <BottomNavigation />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 0.5,
        borderBottomColor: '#E5E5E5',
    },
    backButton: {
        padding: 20, // Reduced from 20 to prevent excessive touchable area
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000000',
    },
    deleteButton: {
        padding: 5,
    },
    list: {
        flex: 1,
        backgroundColor: '#F8F8F8',
    },
    notificationItem: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingVertical: 15,
        marginBottom: 1,
        alignItems: 'flex-start',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    iconText: {
        fontSize: 25,
    },
    contentContainer: {
        flex: 1,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000000',
        flex: 1,
    },
    greenDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#34C759',
        marginLeft: 8,
    },
    message: {
        fontSize: 16,
        color: '#0a0a0aff',
        lineHeight: 20,
        marginBottom: 4,
        fontWeight: '600'
    },
    time: {
        fontSize: 12,
        color: '#999999',
    },
    bottomBarWrap: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 20,
        alignItems: 'center'
    },
    bottomNav: {
        backgroundColor: '#1A1A1A',
        width: '90%',
        height: 60,
        borderRadius: 30,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingHorizontal: 15,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    fabCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#F6B745',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -20,
        elevation: 4,
    },
});

export default NotificationsScreen;
