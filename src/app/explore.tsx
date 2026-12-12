import { Ionicons } from "@expo/vector-icons";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

const PILARES = [
  {
    id: "historia",
    titulo: "Quiénes somos",
    icono: "flower-outline" as const,
    texto:
      "Un emprendimiento creado por Ashley Andres y Jasmin Rodriguez, dedicado a flores eternas y detalles en limpiapipas.",
  },
  {
    id: "proposito",
    titulo: "Lo que buscamos",
    icono: "heart-outline" as const,
    texto:
      "Hacer que cada regalo transmita cariño y dure en el tiempo sin marchitarse.",
  },
  {
    id: "diferencia",
    titulo: "Nuestro sello",
    icono: "sparkles-outline" as const,
    texto:
      "Trabajo a mano, colores combinados con cuidado y entregas puntuales.",
  },
];

export default function SobreScreen() {
  const { width } = useWindowDimensions();
  const esPantallaAncha = width >= 760;

  return (
    <View style={styles.background}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.container}>
          {/* Encabezado horizontal */}
          <View style={[styles.topCard, esPantallaAncha && styles.topCardRow]}>
            <View style={styles.logoCircle}>
              <Image
                source={require("../../assets/images/logo.png")}
                style={styles.logo}
              />
            </View>

            <View
              style={[
                styles.topTextGroup,
                esPantallaAncha && styles.alignStart,
              ]}
            >
              <Text style={[styles.kicker, esPantallaAncha && styles.textLeft]}>
                HISTORIA DE MARCA
              </Text>
              <Text style={[styles.title, esPantallaAncha && styles.textLeft]}>
                JASHFLOWER
              </Text>
              <Text
                style={[styles.subtitle, esPantallaAncha && styles.textLeft]}
              >
                Detalles hechos a mano con dedicación para momentos especiales.
              </Text>
            </View>
          </View>

          {/* Cuerpo dividido: foto a la izquierda + puntos cortos a la derecha */}
          <View
            style={[
              styles.contentSplit,
              esPantallaAncha && styles.contentSplitRow,
            ]}
          >
            <View
              style={[styles.photoCard, esPantallaAncha && styles.photoCol]}
            >
              <Image
                source={require("../../assets/images/nosotros.png")}
                style={styles.featureImage}
              />
              <View style={styles.photoCaptionBox}>
                <Text style={styles.photoCaption}>
                  Elaboración artesanal pétalo a pétalo
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.pillarsCol,
                esPantallaAncha && styles.pillarsColWide,
              ]}
            >
              {PILARES.map((item) => (
                <View key={item.id} style={styles.pillarCard}>
                  <View style={styles.pillarHeader}>
                    <View style={styles.iconBadge}>
                      <Ionicons name={item.icono} size={18} color="#8E3B5B" />
                    </View>
                    <Text style={styles.pillarTitle}>{item.titulo}</Text>
                  </View>
                  <Text style={styles.pillarText}>{item.texto}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#FAF4F6",
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 22,
    paddingVertical: 30,
  },
  container: {
    width: "100%",
    maxWidth: 980,
    gap: 24,
  },
  topCard: {
    backgroundColor: "#F9EFF3",
    borderRadius: 22,
    padding: 24,
    borderWidth: 1,
    borderColor: "#E3B8C8",
    alignItems: "center",
    gap: 20,
  },
  topCardRow: {
    flexDirection: "row",
    paddingHorizontal: 32,
  },
  logoCircle: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#D69EB3",
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
  },
  logo: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  topTextGroup: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  alignStart: {
    alignItems: "flex-start",
  },
  kicker: {
    fontSize: 11,
    fontWeight: "700",
    color: "#5C3A7D",
    letterSpacing: 1.8,
    textAlign: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#8E3B5B",
    letterSpacing: 1.5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#3F3038",
    lineHeight: 22,
    marginTop: 2,
    textAlign: "center",
  },
  textLeft: {
    textAlign: "left",
  },
  contentSplit: {
    gap: 20,
  },
  contentSplitRow: {
    flexDirection: "row",
    alignItems: "stretch",
  },
  photoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E8C7D4",
  },
  photoCol: {
    width: "42%",
  },
  featureImage: {
    width: "100%",
    height: 310,
    resizeMode: "cover",
  },
  photoCaptionBox: {
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
  photoCaption: {
    fontSize: 13.5,
    fontWeight: "700",
    color: "#5C3A7D",
    textAlign: "center",
  },
  pillarsCol: {
    gap: 14,
  },
  pillarsColWide: {
    flex: 1,
    justifyContent: "space-between",
  },
  pillarCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E8C7D4",
    gap: 8,
  },
  pillarHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#FAF4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  pillarTitle: {
    fontSize: 16.5,
    fontWeight: "800",
    color: "#8E3B5B",
  },
  pillarText: {
    fontSize: 14,
    color: "#3F3038",
    lineHeight: 21,
  },
});
