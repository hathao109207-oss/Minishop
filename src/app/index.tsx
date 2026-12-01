import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <View style={styles.titleBar}>
          <Text style={styles.title}>MINI SHOP</Text>
        </View>

        <View style={styles.greeting}>
          <Text style={styles.sectionTitle}>Xin chào!</Text>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.sectionTitle}>Chào mừng đến với Mini Shop</Text>
        </View>

        <View style={styles.discover}>
          <Text style={styles.sectionTitle}>Khám phá sản phẩm</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    width: '100%',
    maxWidth: 832,
    alignSelf: 'center',
    paddingHorizontal: 8,
    paddingTop: 24,
  },
  titleBar: {
    backgroundColor: '#173F73',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  greeting: {
    backgroundColor: '#D5E1F0',
    borderTopWidth: 1,
    borderTopColor: '#3B82D0',
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  welcome: {
    paddingHorizontal: 8,
    paddingVertical: 7,
  },
  discover: {
    backgroundColor: '#D5E1F0',
    borderBottomWidth: 1,
    borderBottomColor: '#3B82D0',
    paddingHorizontal: 8,
    paddingVertical: 7,
  },
  sectionTitle: {
    color: '#202B3A',
    fontSize: 17,
    fontWeight: '700',
  },
});
