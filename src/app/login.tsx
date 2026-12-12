import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { auth } from "../firebase/firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignin = async () => {
    if (!email.trim() || !password) {
      alert("Por favor, completa todos los campos para continuar.");
      return;
    }

    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      alert("¡Qué alegría verte en JASHFLOWER! 🌸");
      router.replace("/inicio");
    } catch (error: any) {
      console.log("Firebase login error:", error?.code, error?.message);
      alert(
        `No se pudo iniciar sesión (${error?.code ?? "sin-codigo"}): ${
          error?.message ?? "Verifica tu correo y contraseña."
        }`,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.background}>
      <View style={styles.topBackdrop}>
        <View style={styles.decorativeCircleLeft} />
        <View style={styles.decorativeCircleRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.logoFrame}>
              <Image
                source={require("../../assets/images/logo.png")}
                style={styles.logo}
              />
            </View>
            <Text style={styles.brand}>JASHFLOWER</Text>
            <Text style={styles.tagline}>ESTUDIO DE DISEÑO FLORAL ETERNO</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.subtitulo}>Bienvenido(a) de nuevo</Text>
          <Text style={styles.mensaje}>
            Accede al panel para gestionar colecciones, stock y pedidos
            personalizados.
          </Text>

          <Text style={styles.label}>Correo electrónico</Text>
          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={18} color="#B85C7E" />
            <TextInput
              placeholder="Ingresa tu correo electrónico"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="off"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <Text style={styles.label}>Contraseña</Text>
          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={18} color="#B85C7E" />
            <TextInput
              placeholder="••••••••"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
              autoComplete="off"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSignin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>INICIAR SESIÓN</Text>
            )}
          </TouchableOpacity>

          <View style={styles.footerLink}>
            <Text style={styles.textoPie}>¿Aún no tienes cuenta? </Text>
            <TouchableOpacity onPress={() => router.push("/signup")}>
              <Text style={styles.registro}>Regístrate aquí</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#FDF6F8",
  },
  topBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "42%",
    backgroundColor: "#D9829B",
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: "hidden",
  },
  decorativeCircleLeft: {
    position: "absolute",
    top: -60,
    left: -50,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(255, 255, 255, 0.14)",
  },
  decorativeCircleRight: {
    position: "absolute",
    bottom: -40,
    right: -30,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(183, 154, 214, 0.25)",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  card: {
    width: "100%",
    maxWidth: 600,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 44,
    borderWidth: 1,
    borderColor: "#F3DCE4",
    elevation: 6,
    shadowColor: "#B85C7E",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
  },
  header: {
    alignItems: "center",
  },
  logoFrame: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: "#FDF6F8",
    borderWidth: 1.5,
    borderColor: "#EBC4D2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  logo: {
    width: 94,
    height: 94,
    resizeMode: "contain",
  },
  brand: {
    fontSize: 22,
    fontWeight: "800",
    color: "#2A2126",
    letterSpacing: 2.2,
  },
  tagline: {
    fontSize: 10.5,
    fontWeight: "700",
    color: "#9B7BB8",
    letterSpacing: 1.6,
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: "#F5EBF0",
    marginVertical: 22,
  },
  subtitulo: {
    fontSize: 21,
    fontWeight: "700",
    color: "#2A2126",
    marginBottom: 6,
  },
  mensaje: {
    fontSize: 15,
    color: "#6E5E66",
    marginBottom: 24,
    lineHeight: 22,
  },
  label: {
    fontSize: 14.5,
    fontWeight: "600",
    color: "#43363D",
    marginBottom: 7,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFBFD",
    borderWidth: 1,
    borderColor: "#E8CCD6",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 2,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    paddingLeft: 10,
    fontSize: 15,
    color: "#2A2126",
  },
  button: {
    backgroundColor: "#C86D8A",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14.5,
    letterSpacing: 1.2,
  },
  footerLink: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  textoPie: {
    fontSize: 14.5,
    color: "#6E5E66",
  },
  registro: {
    color: "#9B7BB8",
    fontWeight: "700",
    fontSize: 14.5,
  },
});
