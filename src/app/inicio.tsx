import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

interface ProductoDestacado {
  id: string;
  titulo: string;
  categoria: "Ramos" | "Llaveros" | "Macetas" | "Muñecos";
  resumen: string;
  detalle: string;
  imagen: ImageSourcePropType;
}

const PRODUCTOS: ProductoDestacado[] = [
  {
    id: "ramos",
    titulo: "Ramos de Tulipanes y Girasoles",
    categoria: "Ramos",
    resumen: "Flores eternas moldeadas pétalo a pétalo con limpiapipas.",
    detalle:
      "Ideales para cumpleaños, aniversarios y detalles especiales. Puedes elegir combinación de colores, envoltura y dedicatoria personalizada.",
    imagen: require("../../assets/images/ramos.png"),
  },
  {
    id: "llaveros",
    titulo: "Llaveros Florales Artesanales",
    categoria: "Llaveros",
    resumen: "Detalles ligeros y coloridos para llevar siempre contigo.",
    detalle:
      "Tejidos y moldeados a mano con argolla metálica resistente. Perfectos para recuerdos, regalos entre amigos o personalizar mochilas.",
    imagen: require("../../assets/images/llaveros.png"),
  },
  {
    id: "macetas",
    titulo: "Macetitas Decorativas Eternas",
    categoria: "Macetas",
    resumen: "Arreglos de escritorio que conservan su color sin marchitarse.",
    detalle:
      "Incluye mini maceta decorada y flores de limpiapipas con acabados firmes para alegrar cualquier espacio.",
    imagen: require("../../assets/images/macetas.png"),
  },
  {
    id: "munecos",
    titulo: "Muñecos y Personajes Artesanales",
    categoria: "Muñecos",
    resumen: "Mini figuras y personajes moldeados a mano con limpiapipas.",
    detalle:
      "Detalles llenos de ternura inspirados en personajes y figuras especiales, ideales como regalo original o complemento para tus pedidos.",
    imagen: require("../../assets/images/muñecos.png"),
  },
];

const CATEGORIAS = [
  "Todos",
  "Ramos",
  "Llaveros",
  "Macetas",
  "Muñecos",
] as const;

export default function InicioScreen() {
  const { width } = useWindowDimensions();
  const esPantallaAncha = width >= 720;

  const [categoriaActiva, setCategoriaActiva] =
    useState<(typeof CATEGORIAS)[number]>("Todos");
  const [expandidoId, setExpandidoId] = useState<string | null>(null);

  const productosFiltrados =
    categoriaActiva === "Todos"
      ? PRODUCTOS
      : PRODUCTOS.filter((p) => p.categoria === categoriaActiva);

  const toggleDetalle = (id: string) => {
    setExpandidoId((prev) => (prev === id ? null : id));
  };

  return (
    <View style={styles.background}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.container}>
          <View
            style={[styles.heroBanner, esPantallaAncha && styles.heroBannerRow]}
          >
            <View style={styles.heroLeft}>
              <View style={styles.logoBox}>
                <Image
                  source={require("../../assets/images/logo.png")}
                  style={styles.logo}
                />
              </View>
            </View>

            <View
              style={[
                styles.heroRight,
                esPantallaAncha && styles.heroRightAligned,
              ]}
            >
              <Text
                style={[styles.brandKicker, esPantallaAncha && styles.textLeft]}
              >
                COLECCIÓN ARTESANAL
              </Text>

              <Text
                style={[styles.brandTitle, esPantallaAncha && styles.textLeft]}
              >
                JASHFLOWER
              </Text>

              <Text
                style={[styles.brandDesc, esPantallaAncha && styles.textLeft]}
              >
                Creamos flores eternas y detalles únicos hechos a mano con
                limpiapipas, elaborados con dedicación, ternura y amor por cada
                detalle.
              </Text>
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleGroup}>
              <Text style={styles.sectionKicker}>CATÁLOGO DESTACADO</Text>
              <Text style={styles.sectionTitle}>Nuestras creaciones</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              {CATEGORIAS.map((cat) => {
                const activa = categoriaActiva === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.filterChip,
                      activa && styles.filterChipActive,
                    ]}
                    activeOpacity={0.85}
                    onPress={() => setCategoriaActiva(cat)}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
                        activa && styles.filterChipTextActive,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          <View style={styles.grid}>
            {productosFiltrados.map((item) => {
              const abierto = expandidoId === item.id;
              return (
                <View
                  key={item.id}
                  style={[
                    styles.productCard,
                    esPantallaAncha ? styles.cardHalf : styles.cardFull,
                  ]}
                >
                  <View style={styles.imageWrapper}>
                    <Image source={item.imagen} style={styles.productImage} />
                  </View>

                  <View style={styles.cardBody}>
                    <View style={styles.cardTextGroup}>
                      <Text style={styles.productTitle}>{item.titulo}</Text>
                      <Text style={styles.productSummary}>{item.resumen}</Text>

                      {abierto && (
                        <View style={styles.detailBox}>
                          <Text style={styles.productDetail}>
                            {item.detalle}
                          </Text>
                        </View>
                      )}
                    </View>

                    <TouchableOpacity
                      style={[
                        styles.detailButton,
                        abierto && styles.detailButtonOutline,
                      ]}
                      activeOpacity={0.85}
                      onPress={() => toggleDetalle(item.id)}
                    >
                      <Text
                        style={[
                          styles.detailButtonText,
                          abierto && styles.detailButtonTextOutline,
                        ]}
                      >
                        {abierto ? "Ocultar detalles" : "Ver detalles"}
                      </Text>
                      <Ionicons
                        name={abierto ? "chevron-up" : "chevron-down"}
                        size={16}
                        color={abierto ? "#8E3B5B" : "#FFFFFF"}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>

          <View style={styles.footerBox}>
            <Text style={styles.footerBrand}>© 2026 JASHFLOWER</Text>
            <Text style={styles.footerLabel}>Desarrollado por:</Text>
            <Text style={styles.footerAuthor}>• Ashley Andres</Text>
            <Text style={styles.footerAuthor}>• Jasmin Rodriguez</Text>
            <Text style={styles.footerRights}>
              Todos los derechos reservados.
            </Text>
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
  },
  heroBanner: {
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#F9EFF3",
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: "#E3B8C8",
    alignItems: "center",
    gap: 22,
    marginBottom: 34,
    elevation: 3,
    shadowColor: "#6E2743",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
  },
  heroBannerRow: {
    flexDirection: "row",
    paddingHorizontal: 38,
    paddingVertical: 32,
    gap: 32,
  },
  heroLeft: {
    alignItems: "center",
    justifyContent: "center",
  },
  logoBox: {
    width: 126,
    height: 126,
    borderRadius: 63,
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
  heroRight: {
    flex: 1,
    alignItems: "center",
  },
  heroRightAligned: {
    alignItems: "flex-start",
  },
  brandKicker: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#5C3A7D",
    letterSpacing: 2,
    marginBottom: 4,
    textAlign: "center",
  },
  brandTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: "#8E3B5B",
    letterSpacing: 1.8,
    textAlign: "center",
  },
  brandDesc: {
    fontSize: 15.5,
    color: "#3F3038",
    lineHeight: 24,
    marginTop: 10,
    maxWidth: 600,
    textAlign: "center",
  },
  textLeft: {
    textAlign: "left",
  },
  sectionHeader: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 16,
    marginBottom: 20,
  },
  sectionTitleGroup: {
    gap: 2,
  },
  sectionKicker: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#8E3B5B",
    letterSpacing: 1.6,
  },
  sectionTitle: {
    fontSize: 23,
    fontWeight: "800",
    color: "#5C3A7D",
  },
  filterRow: {
    gap: 8,
    paddingVertical: 2,
  },
  filterChip: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFC2CE",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  filterChipActive: {
    backgroundColor: "#5C3A7D",
    borderColor: "#5C3A7D",
  },
  filterChipText: {
    fontSize: 13.5,
    fontWeight: "700",
    color: "#5C3A7D",
  },
  filterChipTextActive: {
    color: "#FFFFFF",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 20,
  },
  cardHalf: {
    width: "48.8%",
  },
  cardFull: {
    width: "100%",
  },
  productCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E8C7D4",
    elevation: 3,
    shadowColor: "#6E2743",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
  },
  imageWrapper: {
    width: "100%",
    height: 230,
    backgroundColor: "#F6E9EE",
  },
  productImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  cardBody: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
    gap: 16,
  },
  cardTextGroup: {
    gap: 6,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#8E3B5B",
    lineHeight: 24,
  },
  productSummary: {
    fontSize: 14.5,
    color: "#4B3C44",
    lineHeight: 21,
  },
  detailBox: {
    backgroundColor: "#FAF4F6",
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#EAD0DA",
  },
  productDetail: {
    fontSize: 14,
    color: "#2E2229",
    lineHeight: 21,
  },
  detailButton: {
    backgroundColor: "#8E3B5B",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  detailButtonOutline: {
    backgroundColor: "#FDF2F5",
    borderWidth: 1,
    borderColor: "#8E3B5B",
  },
  detailButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  detailButtonTextOutline: {
    color: "#8E3B5B",
  },
  footerBox: {
    marginTop: 38,
    paddingTop: 24,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: "#E4C8D4",
    alignItems: "center",
    gap: 4,
  },
  footerBrand: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#8E3B5B",
  },
  footerLabel: {
    fontSize: 13.5,
    fontWeight: "600",
    color: "#5C3A7D",
    marginTop: 2,
  },
  footerAuthor: {
    fontSize: 13.5,
    fontWeight: "600",
    color: "#3F3038",
  },
  footerRights: {
    fontSize: 12.5,
    color: "#6F5D67",
    marginTop: 4,
  },
});
