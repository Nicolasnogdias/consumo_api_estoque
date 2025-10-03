import React, { useEffect } from "react";
import { View, ActivityIndicator, Image, StyleSheet } from "react-native";

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Home");
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.splashContainer}>
      <Image
        source={{
          uri: "https://s2.glbimg.com/-DL9RvQZMAoBh9tTCD8-9f3pCr4=/e.glbimg.com/og/ed/f/original/2017/07/12/bm_comedy_wildlife_02774475.jpg",
        }}
        style={styles.splashImage}
      />
      <ActivityIndicator
        size="large"
        color="#0000ff"
        style={styles.loader}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  splashImage: {
    width: 300,
    height: 300,
    marginBottom: 20,
  },
  loader: {
    marginTop: 20,
  },
});

export default SplashScreen;
