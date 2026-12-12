import { router } from "expo-router";
import { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Splash() {
  const opacidad = useRef(new Animated.Value(0)).current;
  const elevacion = useRef(new Animated.Value(16)).current;
  const escalaLogo = useRef(new Animated.Value(0.92)).current;
  const pulsoHalo = useRef(new Animated.Value(1)).current;
  const barra = useRef(new Animated.Value(0)).current;

  const entrar = () => {
    router.replace("/login");
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacidad, {
        toValue: 1,
        duration: 550,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(elevacion, {
        toValue: 0,
        duration: 550,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(escalaLogo, {
        toValue: 1,
        friction: 7,
        tension: 70,
        useNativeDriver: true,
      }),
      Animated.timing(barra, {
        toValue: 1,
        duration: 5000,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: false,
      }),
    ]).start();

    const loopHalo = Animated.loop(
      Animated.sequence([
        Animated.timing(pulsoHalo, {
          toValue: 1.05,
          duration: 1200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulsoHalo, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    loopHalo.start();

    const timer = setTimeout(() => {
      entrar();
    }, 5000);

    return () => {
      loopHalo.stop();
      clearTimeout(timer);
    };
  }, [barra, elevacion, escalaLogo, opacidad, pulsoHalo]);

  const anchoProgreso = barra.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <TouchableOpacity
      activeOpacity={0.98}
      onPress={entrar}
      style={styles.container}
    >
      <View style={styles.decorTopLeft} />
      <View style={styles.decorBottomRight} />

      <Animated.View
        style={[
          styles.content,
          { opacity: opacidad, transform: [{ translateY: elevacion }] },
        ]}
      >
        <View style={styles.logoWrapper}>
          <Animated.View
            style={[styles.haloRing, { transform: [{ scale: pulsoHalo }] }]}
          />
          <Animated.View
            style={[styles.outerRing, { transform: [{ scale: escalaLogo }] }]}
          >
            <View style={styles.innerCircle}>
              <Image
                source={require("../../assets/images/logo.png")}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
          </Animated.View>
        </View>

        <Text style={styles.bienvenida}>BIENVENIDO/A</Text>
        <View style={styles.accentLine} />
        <Text style={styles.titulo}>JASHFLOWER</Text>
        <Text style={styles.subtitulo}>
          Flores eternas y detalles de limpiapipas 🌸
        </Text>

        <View style={styles.loaderWrap}>
          <View style={styles.track}>
            <Animated.View style={[styles.fill, { width: anchoProgreso }]} />
          </View>
          <Text style={styles.cargando}>Preparando catálogo...</Text>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6EEF1",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
    overflow: "hidden",
  },
  decorTopLeft: {
    position: "absolute",
    top: -100,
    left: -100,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#EEDAE2",
  },
  decorBottomRight: {
    position: "absolute",
    bottom: -120,
    right: -120,
    width: 290,
    height: 290,
    borderRadius: 145,
    backgroundColor: "#EAD2DC",
  },
  content: {
    alignItems: "center",
    maxWidth: 420,
    width: "100%",
  },
  logoWrapper: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 22,
  },
  haloRing: {
    position: "absolute",
    width: 174,
    height: 174,
    borderRadius: 87,
    borderWidth: 1,
    borderColor: "#E2B6C7",
    backgroundColor: "rgba(252, 248, 250, 0.45)",
  },
  outerRing: {
    width: 156,
    height: 156,
    borderRadius: 78,
    borderWidth: 1.5,
    borderColor: "#D8A4B7",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FCF8FA",
  },
  innerCircle: {
    width: 136,
    height: 136,
    borderRadius: 68,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#8E3B5B",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  logo: {
    width: 98,
    height: 98,
  },
  bienvenida: {
    fontSize: 13,
    fontWeight: "800",
    color: "#5E243B",
    letterSpacing: 3,
  },
  accentLine: {
    width: 28,
    height: 2,
    borderRadius: 2,
    backgroundColor: "#D8A4B7",
    marginVertical: 8,
  },
  titulo: {
    fontSize: 33,
    fontWeight: "900",
    color: "#8E3B5B",
    letterSpacing: 1.8,
  },
  subtitulo: {
    fontSize: 15,
    color: "#4B3C44",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 22,
  },
  loaderWrap: {
    width: "100%",
    maxWidth: 240,
    alignItems: "center",
    marginTop: 30,
    gap: 10,
  },
  track: {
    width: "100%",
    height: 4,
    backgroundColor: "#E4C4D1",
    borderRadius: 99,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: "#8E3B5B",
    borderRadius: 99,
  },
  cargando: {
    fontSize: 12.5,
    fontWeight: "600",
    color: "#5E243B",
    letterSpacing: 0.4,
  },
});
