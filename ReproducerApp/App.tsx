import { useEffect, useRef, useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ScrollRange />
    </SafeAreaProvider>
  );
}

// css-overflow-3 counts a box placed past the content container's end in its scroll container's scrollable overflow.
function ScrollRange() {
  const safeAreaInsets = useSafeAreaInsets();
  const scrollView = useRef<ScrollView>(null);
  const offset = useRef(0);
  const [reading, setReading] = useState('measuring');

  useEffect(() => {
    const scrollTimer = setTimeout(
      () => scrollView.current?.scrollToEnd({ animated: false }),
      500,
    );
    const readTimer = setTimeout(() => {
      const element = scrollView.current as unknown as Element | null;
      setReading(
        `scrollHeight ${element?.scrollHeight ?? -1}, clientHeight ${element?.clientHeight ?? -1}, scrolled to ${Math.round(offset.current)}`,
      );
    }, 1500);
    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(readTimer);
    };
  }, []);

  return (
    <View style={[styles.screen, { paddingTop: safeAreaInsets.top + 16 }]}>
      <ScrollView
        ref={scrollView}
        style={styles.scrollView}
        scrollEventThrottle={16}
        onScroll={event => {
          offset.current = event.nativeEvent.contentOffset.y;
        }}
      >
        <View style={styles.content}>
          <View style={styles.overflowing} />
        </View>
      </ScrollView>
      <Text accessible accessibilityLabel={reading} style={styles.caption}>
        {reading}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flexGrow: 0,
    width: 200,
    height: 400,
  },
  content: {
    height: 400,
    backgroundColor: '#d3d3d3',
  },
  overflowing: {
    position: 'absolute',
    top: 400,
    width: 100,
    height: 300,
    backgroundColor: '#ff0000',
  },
  caption: {
    marginTop: 8,
    fontSize: 12,
    color: '#57606a',
  },
});

export default App;
