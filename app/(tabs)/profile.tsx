import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Image,
  Dimensions, 
  SafeAreaView,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { images } from '@/constants/images';
import { Link } from 'expo-router';

const { width } = Dimensions.get('window');

// --- Reusable Components ---

const GradientButton = ({ title, onPress, style }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
    <LinearGradient
      colors={['#A855F7', '#EC4899']} // Purple to Pink gradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[styles.gradientButton, style]}
    >
      <Text style={styles.btnText}>{title}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const ContactItem = ({ icon, title, line1, line2 }) => (
  <View style={styles.contactItemContainer}>
    <View style={styles.iconCircle}>
      <Ionicons name={icon} size={20} color="#EC4899" />
    </View>
    <View>
      <Text style={styles.contactItemTitle}>{title}</Text>
      <Text style={styles.contactItemText}>{line1}</Text>
      {line2 && <Text style={styles.contactItemText}>{line2}</Text>}
    </View>
  </View>
);

const SocialIcon = ({ name, url }: { name: string; url?: string }) => (
  <TouchableOpacity
    style={styles.socialIcon}
    onPress={url ? () => { 
      // Open the url if provided
      import('react-native').then(({ Linking }) => Linking.openURL(url));
    } : undefined}
  >
    <FontAwesome5 name={name} size={18} color="#FFF" />
  </TouchableOpacity>
);

const FooterLink = ({ text }) => (
  <TouchableOpacity>
    <Text style={styles.footerLink}>{text}</Text>
  </TouchableOpacity>
);

// --- Main App Component ---

export default function App() {
  return (
    <SafeAreaView className='flex-1 bg-primary'>
        <Image source={images.bg} className="absolute w-full z-0" />
      <StatusBar barStyle="light-content" backgroundColor="#05050A" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HERO SECTION */}
        <View style={styles.heroSection}>
            {/* Background glow simulation */}
            <View style={styles.glow} />
            <Text style={styles.heroTitle}>Contact us</Text>
        </View>

        {/* CONTENT CONTAINER */}
        <View style={styles.contentContainer}>
          
          {/* LEFT SIDE: INFO */}
          <View style={styles.section}>
            <Text style={styles.tagline}>Yohannes Hussen Ali</Text>
            <Text style={styles.headline}>Seamless Communication, Global Impact.</Text>

            <View style={styles.contactGrid}>
              
              <ContactItem 
                icon="call" title="LET'S TALK" 
                line1="Phone: +251 983227678" line2="" 
              />
              <ContactItem 
                icon="mail" title="EMAIL SUPPORT" 
                line1="" line2="yohanneshussen2930@gmail.com" 
              />
            </View>

            <Text style={styles.socialLabel}>Or In Social Media</Text>
            <View style={styles.socialRow}>
              <SocialIcon name="telegram" url="tg://resolve?domain=YohannesHussen" />
              <SocialIcon name="inbox" url='mailto:yohanneshussen@gmail.com' />
              <SocialIcon name="linkedin-in" url='linkedin://profile/yohannes-hussen-968aab2a6' />
            </View>
          </View>

        </View>

        {/* FOOTER */}
        <View style={styles.footer}>

          <View style={styles.footerColumns}>
            <View style={styles.footerCol}>
              <Text style={styles.footerHeader}>Services</Text>
              <FooterLink text="Website Development" />
              <FooterLink text="App Development" />
              <FooterLink text="Digital Marketing" />
              <FooterLink text="Graphic Design" />
            </View>
            <View style={styles.footerCol}>
              <Text style={styles.footerHeader}>Company</Text>
              <FooterLink text="About us" />
              <FooterLink text="Our Team" />
              <FooterLink text="Careers" />
              <FooterLink text="Legal Notices" />
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- Styles ---

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    top: -100,
    alignSelf: 'center',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(168, 85, 247, 0.15)', // Purple glow
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 20,
    height: 25,
    borderRadius: 4,
    marginRight: 8,
  },
  logoText: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'System', // Use a sans-serif like Poppins in real app
  },
  
  // Hero
  heroSection: {
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
  },
  heroSubtitle: {
    color: '#9CA3AF',
    textAlign: 'center',
    fontSize: 16,
    maxWidth: 300,
  },

  // Main Content
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  
  // Left Side (Info)
  section: {
    marginBottom: 40,
  },
  tagline: {
    color: '#EC4899', // Pink
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 10,
    fontSize: 19,
  },
  headline: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
    lineHeight: 36,
  },
  description: {
    color: '#9CA3AF',
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 30,
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  contactItemContainer: {
    width: '48%', // 2 columns
    marginBottom: 25,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1F1F2E',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  contactItemTitle: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 4,
  },
  contactItemText: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  socialLabel: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 15,
    marginTop: 10,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 10,
  },
  socialIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },

  // Right Side (Form)
  formCard: {
    backgroundColor: '#0F1016', // Slightly lighter than bg
    padding: 25,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F1F2E',
  },
  formTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  formSubtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    marginBottom: 25,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#08080C',
    color: '#FFF',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1F1F2E',
    fontSize: 14,
    marginBottom: 15,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  gradientButton: {
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  btnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },

  // Map
  mapContainer: {
    height: 250,
    width: '100%',
    position: 'relative',
    marginBottom: 40,
  },
  mapImage: {
    width: '100%',
    height: '100%',
    opacity: 0.7,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },

  // Footer
  footer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    backgroundColor: '#030305',
  },
  footerBrand: {
    marginBottom: 30,
  },
  footerText: {
    color: '#9CA3AF',
    lineHeight: 22,
  },
  footerColumns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  footerCol: {
    width: '45%',
  },
  footerHeader: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 15,
  },
  footerLink: {
    color: '#9CA3AF',
    marginBottom: 10,
    fontSize: 14,
  },
  copyright: {
    borderTopWidth: 1,
    borderTopColor: '#1F1F2E',
    paddingTop: 20,
    alignItems: 'center',
  },
  footerSmallText: {
    color: '#6B7280',
    fontSize: 12,
  }
});