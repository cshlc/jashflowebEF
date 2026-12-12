import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

interface MedioContacto {
  id: string;
  etiqueta: string;
  valor: string;
  icono:
    | "call-outline"
    | "mail-outline"
    | "logo-instagram"
    | "logo-facebook"
    | "location-outline";
  url?: string;
}

const WHATSAPP_URL =
  "https://wa.me/51949836408?text=" +
  encodeURIComponent(
    "Hola JASHFLOWER, quisiera consultar sobre sus creaciones.",
  );

const MEDIOS_CONTACTO: MedioContacto[] = [
  {
    id: "telefono",
    etiqueta: "Teléfono / WhatsApp",
    valor: "949 836 408",
    icono: "call-outline",
    url: WHATSAPP_URL,
  },
  {
    id: "correo",
    etiqueta: "Correo",
    valor: "jashflower@gmail.com",
    icono: "mail-outline",
  },
  {
    id: "instagram",
    etiqueta: "Instagram",
    valor: "@jashflower.pe",
    icono: "logo-instagram",
  },
  {
    id: "facebook",
    etiqueta: "Facebook",
    valor: "JASHFLOWER Artesanal",
    icono: "logo-facebook",
  },
  {
    id: "direccion",
    etiqueta: "Dirección",
    valor: "Lima, Perú · Entregas coordinadas",
    icono: "location-outline",
  },
];

export default function ContactosScreen() {
  const { width } = useWindowDimensions();
  const esPantallaAncha = width >= 760;

  const abrirWhatsApp = async () => {
    try {
      await Linking.openURL(WHATSAPP_URL);
    } catch {
      Alert.alert(
        "No se pudo abrir WhatsApp",
        "Puedes escribirnos directamente al número 949 836 408.",
      );
    }
  };

  return (
    <View style={styles.background}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.container}>
          <View style={styles.headerBlock}>
            <Text style={styles.title}>Conecta con JASHFLOWER</Text>
            <Text style={styles.subtitle}>
              Escríbenos por teléfono, correo o redes para consultar
              disponibilidad, precios o pedidos personalizados.
            </Text>
          </View>

          <View
            style={[
              styles.splitRow,
              esPantallaAncha && styles.splitRowHorizontal,
            ]}
          >
            <View style={[styles.infoCard, esPantallaAncha && styles.leftCol]}>
              <View style={styles.imageBox}>
                <Image
                  source={require("../../assets/images/contactos.png")}
                  style={styles.contactImage}
                />
              </View>

              <View style={styles.channelsBody}>
                <Text style={styles.cardHeading}>Encuéntranos en</Text>

                {MEDIOS_CONTACTO.map((item) => {
                  const esEnlace = Boolean(item.url);

                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.channelRow,
                        esEnlace && styles.channelRowClickable,
                      ]}
                      activeOpacity={esEnlace ? 0.8 : 1}
                      disabled={!esEnlace}
                      onPress={esEnlace ? abrirWhatsApp : undefined}
                    >
                      <View style={styles.channelIcon}>
                        <Ionicons name={item.icono} size={18} color="#8E3B5B" />
                      </View>
                      <View style={styles.channelTextGroup}>
                        <Text style={styles.channelLabel}>{item.etiqueta}</Text>
                        <Text
                          style={[
                            styles.channelValue,
                            esEnlace && styles.channelLinkText,
                          ]}
                        >
                          {item.valor}
                        </Text>
                      </View>
                      {esEnlace && (
                        <Ionicons
                          name="open-outline"
                          size={16}
                          color="#8E3B5B"
                        />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View
              style={[styles.serviceCard, esPantallaAncha && styles.rightCol]}
            >
              <View style={styles.serviceHeader}>
                <Text style={styles.serviceTitle}>Atención y Pedidos</Text>
                <Text style={styles.serviceHint}>
                  Cada creación se elabora a mano. Escríbenos directamente para
                  cotizar colores, presentaciones, entregas o regalos para
                  fechas especiales.
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoHighlights}>
                <View style={styles.highlightBox}>
                  <Text style={styles.highlightTitle}>
                    Elaboración artesanal
                  </Text>
                  <Text style={styles.highlightDetail}>
                    Detalles hechos a mano con opciones de color y dedicatoria.
                  </Text>
                </View>

                <View style={styles.highlightBox}>
                  <Text style={styles.highlightTitle}>Pedidos y entregas</Text>
                  <Text style={styles.highlightDetail}>
                    Consultas directas para coordinar disponibilidad y envío.
                  </Text>
                </View>

                <View style={styles.scheduleBox}>
                  <Text style={styles.scheduleLabel}>Horario de atención</Text>
                  <Text style={styles.scheduleValue}>
                    Lunes a sábado · 9:00 a. m. – 8:00 p. m.
                  </Text>
                </View>
              </View>

              <View style={styles.serviceFooter}>
                <TouchableOpacity
                  style={styles.whatsappButton}
                  activeOpacity={0.85}
                  onPress={abrirWhatsApp}
                >
                  <Ionicons name="logo-whatsapp" size={18} color="#FFFFFF" />
                  <Text style={styles.whatsappButtonText}>
                    Escribir por WhatsApp
                  </Text>
                </TouchableOpacity>
              </View>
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
    backgroundColor: "#F6EEF1",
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
  headerBlock: {
    backgroundColor: "#F2E3E9",
    borderRadius: 22,
    padding: 24,
    borderWidth: 1.5,
    borderColor: "#D8A5B8",
    gap: 4,
  },
  kicker: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#5C3A7D",
    letterSpacing: 1.8,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#8E3B5B",
  },
  subtitle: {
    fontSize: 15,
    color: "#3F3038",
    lineHeight: 22,
    marginTop: 2,
  },
  splitRow: {
    gap: 20,
  },
  splitRowHorizontal: {
    flexDirection: "row",
    alignItems: "stretch",
  },
  infoCard: {
    backgroundColor: "#FCF8FA",
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#DFB4C5",
  },
  leftCol: {
    width: "44%",
  },
  imageBox: {
    width: "100%",
    height: 210,
    backgroundColor: "#EFE0E7",
  },
  contactImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  channelsBody: {
    padding: 20,
    gap: 12,
  },
  cardHeading: {
    fontSize: 17,
    fontWeight: "800",
    color: "#5C3A7D",
    marginBottom: 2,
  },
  channelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 9,
    borderRadius: 12,
    backgroundColor: "#F6ECEF",
  },
  channelRowClickable: {
    backgroundColor: "#F2E2E8",
    borderWidth: 1,
    borderColor: "#D8A4B7",
  },
  channelIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0BAC9",
    justifyContent: "center",
    alignItems: "center",
  },
  channelTextGroup: {
    flex: 1,
  },
  channelLabel: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#5C3A7D",
  },
  channelValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3F3038",
  },
  channelLinkText: {
    color: "#8E3B5B",
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  serviceCard: {
    backgroundColor: "#FCF8FA",
    borderRadius: 22,
    padding: 26,
    borderWidth: 1.5,
    borderColor: "#DFB4C5",
    gap: 18,
    justifyContent: "flex-start",
  },
  rightCol: {
    flex: 1,
  },
  serviceHeader: {
    gap: 6,
  },
  serviceTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#8E3B5B",
  },
  serviceHint: {
    fontSize: 14,
    color: "#4B3C44",
    lineHeight: 21,
  },
  divider: {
    height: 1,
    backgroundColor: "#E9CBD7",
  },
  infoHighlights: {
    gap: 12,
  },
  highlightBox: {
    backgroundColor: "#F6ECEF",
    borderWidth: 1,
    borderColor: "#E5C6D3",
    borderRadius: 14,
    padding: 13,
    gap: 2,
  },
  highlightTitle: {
    fontSize: 14.5,
    fontWeight: "700",
    color: "#5C3A7D",
  },
  highlightDetail: {
    fontSize: 13.5,
    color: "#3F3038",
    lineHeight: 19,
  },
  scheduleBox: {
    backgroundColor: "#F2EBF8",
    borderWidth: 1,
    borderColor: "#D1BEE3",
    borderRadius: 14,
    padding: 13,
    gap: 2,
  },
  scheduleLabel: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#5C3A7D",
  },
  scheduleValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3F3038",
  },
  serviceFooter: {
    marginTop: "auto",
  },
  whatsappButton: {
    backgroundColor: "#8E3B5B",
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    shadowColor: "#8E3B5B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 2,
  },
  whatsappButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
