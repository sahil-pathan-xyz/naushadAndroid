// AccountScreen.js (Complete code with corrected horizontal toggles)
import React, {useState, useEffect, useCallback} from 'react';
import {
  Appearance,
  Alert,
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Pressable,
  Switch,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import {NavigationContainer, useFocusEffect} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// Using classic react-native-vector-icons (install: npm install react-native-vector-icons)
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// Color palettes matching the image
const Palettes = {
  light: {
    bg: '#FFFFFF',
    card: '#FFFFFF',
    text: '#000000',
    sub: '#666666',
    divider: '#E5E7EB',
    tint: '#666666',
    primary: '#000000',
    accent: '#2B62FA',
    activeToggle: '#007AFF',
  },
  dark: {
    bg: '#000000',
    card: '#1C1C1E',
    text: '#FFFFFF',
    sub: '#8E8E93',
    divider: '#3A3A3C',
    tint: '#8E8E93',
    primary: '#FFFFFF',
    accent: '#007AFF',
    activeToggle: '#34C759',
  },
};

// Enhanced Row component matching image layout
const MenuRow = ({
  icon,
  title,
  subtitle,
  onPress,
  showArrow = true,
  theme,
  isLast = false,
}) => {
  const C = Palettes[theme];
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.menuRow,
        {
          backgroundColor: pressed ? '#F5F5F5' : 'transparent',
          borderBottomWidth: isLast ? 0 : StyleSheet.hairlineWidth,
          borderBottomColor: '#E5E7EB',
        },
      ]}>
      <View style={styles.rowContent}>
        <View style={styles.iconContainer}>
          {icon}
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.rowTitle, {color: C.text}]}>{title}</Text>
          <Text style={[styles.rowSubtitle, {color: C.sub}]}>{subtitle}</Text>
        </View>
        {showArrow && (
          <Ionicons name="chevron-forward" size={16} color={C.sub} />
        )}
      </View>
    </Pressable>
  );
};

// Theme toggle component with horizontal layout matching the image
const ThemeToggle = ({theme, onThemeChange}) => {
  const C = Palettes[theme];
  
  return (
    <View style={styles.themeSection}>
      <View style={styles.themeSectionHeader}>
        <View style={styles.iconContainer}>
          <Ionicons name="color-palette-outline" size={20} color={C.tint} />
        </View>
        <View style={styles.themeTextContainer}>
          <Text style={[styles.sectionTitle, {color: C.text}]}>Theme</Text>
          <Text style={[styles.sectionSubtitle, {color: C.sub}]}>
            Switch between light and dark appearance
          </Text>
        </View>
      </View>
      
      {/* Horizontal toggle layout matching image */}
      <View style={styles.horizontalToggleContainer}>
        <View style={styles.toggleOption}>
          <Ionicons name="moon" size={16} color={C.tint} />
          <Text style={[styles.toggleLabel, {color: C.text}]}>Dark</Text>
          <Switch
            value={theme === 'dark'}
            onValueChange={(value) => onThemeChange(value ? 'dark' : 'light')}
            trackColor={{false: '#E5E7EB', true: '#34C759'}}
            thumbColor="#FFFFFF"
            style={styles.switch}
          />
        </View>
        
        <View style={styles.toggleOption}>
          <Ionicons name="sunny" size={16} color={C.tint} />
          <Text style={[styles.toggleLabel, {color: C.text}]}>Light</Text>
          <Switch
            value={theme === 'light'}
            onValueChange={(value) => onThemeChange(value ? 'light' : 'dark')}
            trackColor={{false: '#E5E7EB', true: '#007AFF'}}
            thumbColor="#FFFFFF"
            style={styles.switch}
          />
        </View>
      </View>
    </View>
  );
};

const AccountScreen = ({navigation}) => {
  const [theme, setTheme] = useState('light');

  const handleThemeChange = useCallback((newTheme) => {
    setTheme(newTheme);
  }, []);

  const C = Palettes[theme];

  const navigate = (screen) => {
    // For demo purposes, show alert. Replace with actual navigation
    Alert.alert('Navigate', `Going to ${screen}`);
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: C.bg}]}>
      <StatusBar 
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} 
        backgroundColor={C.bg} 
      />
      
      {/* Header */}
      <View style={[styles.header, {backgroundColor: C.bg}]}>
        <Pressable 
          onPress={() => navigation?.goBack()} 
          style={styles.backButton}
          hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={C.text} />
        </Pressable>
        <Text style={[styles.headerTitle, {color: C.text}]}>Account</Text>
        <View style={{width: 24}} />
      </View>

      <ScrollView 
        style={{flex: 1}}
        contentContainerStyle={{paddingBottom: 120}}
        showsVerticalScrollIndicator={false}>
        
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image
            source={require("../../assets/images/achal.png")}
            style={styles.profileImage}
          />
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, {color: C.text}]}>Aanchal Jain</Text>
            <Text style={[styles.profileEmail, {color: C.sub}]}>
              aachalsehti38881@gmail.com
            </Text>
          </View>
          <Pressable onPress={() => navigate('Edit Profile')} style={styles.editButton}>
            <Ionicons name="pencil" size={18} color={'#2B62FA'} />
          </Pressable>
        </View>

        {/* Edit Profile Row */}
        <MenuRow
          icon={<Feather name="edit" size={20} color={C.tint} />}
          title="Edit Profile"
          subtitle="Update your name , phone , and address"
          onPress={() => navigate('Edit Profile')}
          theme={theme}
        />

        {/* Theme Section */}
        <ThemeToggle theme={theme} onThemeChange={handleThemeChange} />

        {/* Main Menu Section */}
        <MenuRow
          icon={<Feather name="shopping-cart" size={20} color={C.tint} />}
          title="Cart"
          subtitle="View and manage your services"
          onPress={() => navigate('Cart')}
          theme={theme}
        />
        <MenuRow
          icon={<Feather name="grid" size={20} color={C.tint} />}
          title="Catalog"
          subtitle="Browse all our services"
          onPress={() => navigate('Catalog')}
          theme={theme}
        />
        <MenuRow
          icon={<Feather name="gift" size={20} color={C.tint} />}
          title="Refer a friend"
          subtitle="Invite & earn rewards"
          onPress={() => navigate('Refer')}
          theme={theme}
        />
        <MenuRow
          icon={<Feather name="info" size={20} color={C.tint} />}
          title="About us"
          subtitle="Know more about us"
          onPress={() => navigate('About')}
          theme={theme}
        />
        <MenuRow
          icon={<Feather name="lock" size={20} color={C.tint} />}
          title="Privacy Policy"
          subtitle="Your data, our priority"
          onPress={() => navigate('Privacy Policy')}
          theme={theme}
        />
        <MenuRow
          icon={<Feather name="file-text" size={20} color={C.tint} />}
          title="Terms & Conditions"
          subtitle="Read our service rules"
          onPress={() => navigate('Terms')}
          theme={theme}
        />
        <MenuRow
          icon={<Feather name="refresh-cw" size={20} color={C.tint} />}
          title="App Version: v1.0.0"
          subtitle="Latest stable release"
          onPress={() => Alert.alert('Version', 'App Version: v1.0.0\nLatest stable release')}
          showArrow={false}
          theme={theme}
        />
        <MenuRow
          icon={<Feather name="log-out" size={20} color={C.tint} />}
          title="Logout"
          subtitle="Sign out from your account"
          onPress={() => Alert.alert('Logout', 'Are you sure you want to logout?')}
          theme={theme}
          isLast={true}
        />
      </ScrollView>

      {/* Bottom Navigation
      <View style={[styles.bottomNav, {backgroundColor: '#000000'}]}>
        <Pressable style={styles.navItem} onPress={() => navigate('Home')}>
          <Ionicons name="home" size={24} color="#FFFFFF" />
        </Pressable>
        <Pressable style={styles.navItem} onPress={() => navigate('Orders')}>
          <Feather name="grid" size={24} color="#FFFFFF" />
        </Pressable>
        <Pressable style={styles.addButton} onPress={() => navigate('Add')}>
          <Ionicons name="add" size={28} color="#000000" />
        </Pressable>
        <Pressable style={styles.navItem} onPress={() => navigate('Partners')}>
          <MaterialIcons name="handshake" size={24} color="#FFFFFF" />
        </Pressable>
        <Pressable style={styles.navItem} onPress={() => navigate('Account')}>
          <Ionicons name="person" size={24} color="#FF9500" />
        </Pressable>
      </View> */}
    </SafeAreaView>
  );
};

// Navigation setup
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Account" component={AccountScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E5E7EB',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 12,
  },
  profileName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 12,
  },
  editButton: {
    padding: 8,
  },
  menuRow: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  rowContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 24,
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginLeft: 16,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  rowSubtitle: {
    fontSize: 12,
  },
  themeSection: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  themeSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  themeTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  sectionSubtitle: {
    fontSize: 12,
  },
  horizontalToggleContainer: {
    flexDirection: 'row',
    paddingLeft: 40,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  toggleOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 30, // Space between Dark and Light options
  },
  toggleLabel: {
    marginLeft: 8,
    marginRight: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  switch: {
    transform: [{scale: 0.8}],
  },
  bottomNav: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  navItem: {
    padding: 8,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#FF9500',
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#FF9500',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
