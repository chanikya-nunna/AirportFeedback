import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView, StyleSheet, StatusBar as RNStatusBar } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// --- DATA CONSTANTS ---
const FEEDBACK_CATEGORIES = [
  {
    title: "CLEANLINESS",
    options: ["Toilet", "Washbasins", "Odour", "Wet Floor", "Tiles", "Dustbins", "Urinals"]
  },
  {
    title: "TOILETRIES",
    options: ["Handwash", "Toilet Paper", "Hand Dryer", "Hand Napkins"]
  },
  {
    title: "STAFF BEHAVIOUR",
    options: ["Impolite Staff", "Staff Denied Help", "Demanded Tip"]
  },
  {
    title: "MAINTENANCE",
    options: ["Leakage", "Flush Not Working", "Broken Tap", "Broken Toilet Seat", "Broken Tiles", "Drain Clogged", "Washroom Closed"]
  },
  {
    title: "OTHERS",
    options: ["Less No. Of washrooms", "Proximity", "Small Washroom"]
  }
];

const Stack = createNativeStackNavigator();

// --- COMPONENTS ---

const Header = () => (
  <View style={styles.headerContainer}>
    {/* Left Logo (GMR) */}
    <Image 
      source={require('./assets/gmr.png')} 
      style={styles.logo} 
      resizeMode="contain" 
    />

    {/* Right Logo (Tynatech) */}
    <Image 
      source={require('./assets/tyna.png')} 
      style={styles.logo} 
      resizeMode="contain" 
    />
  </View>
);

const RatingScreen = () => {
  const navigation = useNavigation();
  const ratings = [
    { label: "Excellent", color: "#2ecc71", emoji: "😍" },
    { label: "Good", color: "#aadd96", emoji: "😊" },
    { label: "Average", color: "#f1c40f", emoji: "😐" },
    { label: "Poor", color: "#e67e22", emoji: "😟" },
    { label: "Very Bad", color: "#e74c3c", emoji: "😡" },
  ];

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.content}>
        <Text style={styles.bigTitle}>Please Rate Your{"\n"}Washroom Experience</Text>
        <View style={styles.ratingContainer}>
          {ratings.map((rate, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.ratingButton}
              onPress={() => navigation.navigate('Reasons', { rating: rate.label })}
            >
              <View style={[styles.emojiCircleBig, { backgroundColor: rate.color }]}>
                <Text style={styles.emojiTextBig}>{rate.emoji}</Text>
              </View>
              <Text style={styles.ratingLabelBig}>{rate.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

const ReasonsScreen = () => {
  const navigation = useNavigation();
  const [selectedIssues, setSelectedIssues] = useState([]);

  const toggleIssue = (issue) => {
    if (selectedIssues.includes(issue)) {
      setSelectedIssues(selectedIssues.filter(i => i !== issue));
    } else {
      setSelectedIssues([...selectedIssues, issue]);
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.subTitle}>Help us to serve you better.</Text>
      <Text style={styles.instruction}>Kindly select the reasons for your experience.</Text>
      
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.gridContainer}>
          {FEEDBACK_CATEGORIES.map((cat, idx) => (
            <View key={idx} style={styles.categoryColumn}>
              <Text style={styles.categoryTitle}>{cat.title}</Text>
              {cat.options.map((opt, optIdx) => (
                <TouchableOpacity 
                  key={optIdx} 
                  style={[styles.optionButton, selectedIssues.includes(opt) && styles.optionButtonSelected]}
                  onPress={() => toggleIssue(opt)}
                >
                  <Text style={styles.optionText}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.goBack()}>
          <Text style={styles.navButtonText}>Go Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Form')}>
          <Text style={styles.actionButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const FormScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView contentContainerStyle={styles.formContent}>
        <View style={styles.formContainer}>
            <Text style={styles.label}>Name</Text>
            <TextInput style={styles.input} placeholderTextColor="#ccc" />
            
            <Text style={styles.label}>Email</Text>
            <TextInput style={styles.input} placeholderTextColor="#ccc" />
            
            <View style={styles.row}>
                <View style={{flex: 1, marginRight: 10}}>
                    <Text style={styles.label}>Gender</Text>
                    <View style={[styles.input, {justifyContent:'center'}]}><Text style={{color: '#fff'}}>Male</Text></View>
                </View>
                <View style={{flex: 2}}>
                    <Text style={styles.label}>Phone Number</Text>
                    <TextInput style={styles.input} placeholderTextColor="#ccc" keyboardType="phone-pad" />
                </View>
            </View>

            <Text style={styles.label}>Remarks</Text>
            <TextInput style={[styles.input, { height: 100, textAlignVertical: 'top' }]} multiline placeholderTextColor="#ccc" />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.goBack()}>
          <Text style={styles.navButtonText}>Go Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Success')}>
          <Text style={styles.actionButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const SuccessScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.popToTop(); 
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.centerContent}>
        <View style={styles.successIcon}>
           <Text style={{fontSize: 60}}>✈️</Text>
        </View>
        <Text style={styles.successTitle}>THANK YOU FOR YOUR FEEDBACK</Text>
      </View>
    </View>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar hidden={true} />
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'none' }}>
        <Stack.Screen name="Rating" component={RatingScreen} />
        <Stack.Screen name="Reasons" component={ReasonsScreen} />
        <Stack.Screen name="Form" component={FormScreen} />
        <Stack.Screen name="Success" component={SuccessScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#001f3f' },
  
  // FIX: Centered the logos and added a gap between them
  headerContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center', // This centers them horizontally
    alignItems: 'center', 
    height: 120, // Increased height slightly
    marginTop: RNStatusBar.currentHeight || 20,
    gap: 60 // Adds space between the two logos
  },
  
  // FIX: Made logos bigger
  logo: { width: 220, height: 90 },
  
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  bigTitle: { color: 'white', fontSize: 36, fontWeight: 'bold', marginBottom: 60, textAlign: 'center' },
  
  ratingContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 40 }, 
  ratingButton: { alignItems: 'center', margin: 10 },
  
  emojiCircleBig: { width: 120, height: 120, borderRadius: 60, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  emojiTextBig: { fontSize: 60 },
  ratingLabelBig: { color: 'white', fontSize: 22, fontWeight: '600' },

  subTitle: { color: 'white', fontSize: 24, fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  instruction: { color: '#ccc', fontSize: 16, textAlign: 'center', marginBottom: 20 },

  scrollContainer: { flex: 1, paddingHorizontal: 30 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  categoryColumn: { width: '48%', marginBottom: 25 }, 
  categoryTitle: { color: 'white', fontWeight: 'bold', marginBottom: 12, fontSize: 16, textTransform: 'uppercase' },
  optionButton: { borderColor: '#4a6fa5', borderWidth: 1, padding: 14, borderRadius: 6, marginBottom: 10, alignItems: 'center' },
  optionButtonSelected: { backgroundColor: '#3498db', borderColor: '#3498db' },
  optionText: { color: 'white', fontSize: 14, textAlign: 'center' },

  formContent: { flexGrow: 1, justifyContent: 'center' },
  formContainer: { padding: 20, width: '80%', alignSelf: 'center' },
  label: { color: 'white', marginBottom: 8, fontSize: 18 },
  input: { backgroundColor: '#002a55', borderColor: '#4a6fa5', borderWidth: 1, borderRadius: 5, padding: 15, color: 'white', marginBottom: 20, fontSize: 18 },
  row: { flexDirection: 'row' },

  footer: { flexDirection: 'row', justifyContent: 'space-between', padding: 30, paddingBottom: 40 },
  navButton: { padding: 15, borderWidth: 1, borderColor: 'white', borderRadius: 5, width: 150, alignItems: 'center' },
  navButtonText: { color: 'white', fontSize: 18 },
  actionButton: { padding: 15, backgroundColor: '#3498db', borderRadius: 5, width: 150, alignItems: 'center' },
  actionButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },

  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  successIcon: { width: 120, height: 120, borderRadius: 60, borderStyle: 'dashed', borderWidth: 3, borderColor: '#ccc', justifyContent: 'center', alignItems: 'center', marginBottom: 30 },
  successTitle: { color: 'white', fontSize: 32, fontWeight: 'bold', textAlign: 'center' }
});