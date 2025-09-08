// OurProductsScreen.tsx
import React from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
    SafeAreaView,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from '@react-navigation/native';
const products = [
    {
        id: "1",
        name: "Beard oil",
        size: "100 ml",
        price: "₹299",
        oldPrice: "₹399",
        discount: "25%OFF",
        description: "🌿 100% natural oil",
        image: require("../../assets/images/beardoil.png"),
    },
    {
        id: "2",
        name: "Hair serum",
        size: "50 ml",
        price: "₹499",
        oldPrice: "₹699",
        discount: "29%OFF",
        description: "💆 Boosts hair regrowth",
        image: require("../../assets/images/serum.png"),
    },
    {
        id: "3",
        name: "Beard wax",
        size: "30 gm",
        price: "₹249",
        oldPrice: "₹349",
        discount: "29%OFF",
        description: "💈 Long lasting beard styling",
        image: require("../../assets/images/wax.png"),
    },
    {
        id: "4",
        name: "Aloevera gel",
        size: "100 ml",
        price: "₹159",
        oldPrice: "₹229",
        discount: "31%OFF",
        description: "🍃 Soothes & hydrates skin",
        image: require("../../assets/images/gel.png"),
    },
    {
        id: "5",
        name: "Hair spa",
        size: "45 mins",
        price: "₹699",
        oldPrice: "₹999",
        discount: "30%OFF",
        description: "💆 Strong hair & scalp",
        image: require("../../assets/images/hairspa.webp"),
    },
    {
        id: "6",
        name: "Facial",
        size: "dry/oily",
        price: "₹599",
        oldPrice: "₹849",
        discount: "30%OFF",
        description: "💜 Suitable for all skin types",
        image: require("../../assets/images/facial1.png"),
    },
    {
        id: "7",
        name: "Hair cut",
        size: "layer/U",
        price: "₹349",
        oldPrice: "₹499",
        discount: "30%OFF",
        description: "💇 Stylish cut by expert stylists",
        image: require("../../assets/images/haircut1.png"),
    },
    {
        id: "8",
        name: "Detan",
        size: "face & neck",
        price: "₹399",
        oldPrice: "₹599",
        discount: "33%OFF",
        description: "✨ Instant visible result",
        image: require("../../assets/images/detan1.png"),
    },
    {
        id: "9",
        name: "Manicure",
        size: "classic",
        price: "₹399",
        oldPrice: "₹599",
        discount: "33%OFF",
        description: "💅 Relaxing hand care",
        image: require("../../assets/images/manicure.png"),
    },
    {
        id: "10",
        name: "Detan",
        size: "face & neck",
        price: "₹799",
        oldPrice: "₹999",
        discount: "20%OFF",
        description: "✨ Instant visible result",
        image: require("../../assets/images/detan.png"),
    },
    {
        id: "11",
        name: "Threading",
        size: "Eyebrow",
        price: "₹149",
        oldPrice: "₹199",
        discount: "33%OFF",
        description: "✅ Minimal pain, natural thread",
        image: require("../../assets/images/thrdng.png"),
    },
    {
        id: "12",
        name: "Hair spa",
        size: "45 mins",
        price: "₹699",
        oldPrice: "₹999",
        discount: "30%OFF",
        description: "🧖 Boosts scalp hydration",
        image: require("../../assets/images/hairspa.webp"),
    },
];
const OurProductsScreen = () => {
    const renderItem = ({ item }: any) => (
        <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.title}>
                {item.name} - <Text style={styles.size}>{item.size}</Text>
            </Text>
            <View style={styles.priceRow}>
                <Text style={styles.price}>{item.price}</Text>
                <Text style={styles.oldPrice}>{item.oldPrice}</Text>
                <Text style={styles.discount}>({item.discount})</Text>
            </View>
            <Text style={styles.desc}>{item.description}</Text>
            <View style={styles.bottomRow}>
                <View style={styles.ratingBox}>
                    <Text style={styles.rating}>4.1 ★</Text>
                </View>
                <TouchableOpacity>
                    <Icon name="heart-outline" size={20} color="#555" />
                </TouchableOpacity>
            </View>
        </View>
    );
     const navigation = useNavigation();
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F6B745", }}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.navigate("HomeScreen")} >
                    <Icon name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Our Products</Text>
                <TouchableOpacity>
                    <Icon name="heart-outline" size={24} color="#000" />
                </TouchableOpacity>
            </View>

            {/* Products Grid */}
            <FlatList
                data={products}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: "space-between" }}
                contentContainerStyle={{ padding: 10, paddingBottom: 100 }}
            />
            {/* Bottom Navigation */}
           <View style={styles.bottomBarWrap}>
                   <View style={styles.bottomNav}>
                     <Icon name="home" size={22} color="#fff" />
                     <Icon name="document-text-outline" size={22} color="#fff" />
                     <View style={styles.fabCircle}>
                       <Icon name="add" size={26} color="#000" />
                     </View>
                     <Icon name="hand-left-outline" size={22} color="#fff" />
                     <Icon name="person-outline" size={22} color="#fff" />
                   </View>
                 </View>
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 15,
        marginBottom: 10,
        backgroundColor: '#fff',

    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 50.
    },
    card: {
        backgroundColor: "#f0ededff",
        borderRadius: 16,
        padding: 10,
        marginBottom: 15,
        width: "48%",
        shadowColor: "#ede0e0ff",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
        width: 170,
        height: 286,
    },
    image: {
         width: "142",
         height: 135,
          borderRadius: 12 
        },
    title: {
         fontSize: 14,
          fontWeight: "600",
           marginTop: 8 
        },
    size: {
         fontSize: 12,
          color: "#666" 
        },
    priceRow: {
         flexDirection: "row",
          alignItems: "center",
           marginTop: 4 
        },
    price: {
         fontSize: 14,
          fontWeight: "bold",
           color: "#000" 
        },
    oldPrice: {
        fontSize: 12,
        textDecorationLine: "line-through",
        marginLeft: 6,
        color: "#888",
    },
    discount: {
         fontSize: 12,
          marginLeft: 6,
           color: "green" 
        },
    desc: {
         fontSize: 12,
          color: "#444",
           marginTop: 4 
        },
    bottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 6,
    },
    ratingBox: {
        backgroundColor: "green",
        borderRadius: 6,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    rating: {
         fontSize: 12, color: "#fff" },
    // Bottom Nav
     bottomBarWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 16,
    alignItems: 'center'
  },
  bottomNav: {
    backgroundColor: '#111',
    width: '92%',
    height: 54,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },
  fabCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f1b529ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -14,
  },
});
export default OurProductsScreen;