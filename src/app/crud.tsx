import { Ionicons } from "@expo/vector-icons";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { db } from "../firebase/firebase";

interface PiezaCatalogo {
  id: string;
  diseno: string;
  detalle: string;
  precio: number;
  unidades: number;
  linea: string;
  creadoEn?: number;
}

const COLECCION_PRODUCTOS = "productos";

export default function CatalogoStockScreen() {
  const { width } = useWindowDimensions();
  const esPantallaAncha = width >= 820;

  const [piezas, setPiezas] = useState<PiezaCatalogo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [editandoId, setEditandoId] = useState<string | null>(null);

  const [diseno, setDiseno] = useState("");
  const [detalle, setDetalle] = useState("");
  const [precioTexto, setPrecioTexto] = useState("");
  const [unidadesTexto, setUnidadesTexto] = useState("");
  const [linea, setLinea] = useState("");

  useEffect(() => {
    const q = query(
      collection(db, COLECCION_PRODUCTOS),
      orderBy("creadoEn", "desc"),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const lista: PiezaCatalogo[] = snapshot.docs.map((documento) => {
          const data = documento.data();
          return {
            id: documento.id,
            diseno: data.diseno ?? "",
            detalle: data.detalle ?? "",
            precio: Number(data.precio ?? 0),
            unidades: Number(data.unidades ?? 0),
            linea: data.linea ?? "",
            creadoEn: data.creadoEn ?? 0,
          };
        });
        setPiezas(lista);
        setCargando(false);
      },
      (error) => {
        console.error("Error al leer Firestore:", error);
        setCargando(false);
        Alert.alert(
          "Error de conexión",
          "No se pudieron cargar las piezas desde Firestore.",
        );
      },
    );

    return () => unsubscribe();
  }, []);

  const limpiarFormulario = () => {
    setEditandoId(null);
    setDiseno("");
    setDetalle("");
    setPrecioTexto("");
    setUnidadesTexto("");
    setLinea("");
  };

  const cargarParaEditar = (item: PiezaCatalogo) => {
    setEditandoId(item.id);
    setDiseno(item.diseno);
    setDetalle(item.detalle);
    setPrecioTexto(String(item.precio));
    setUnidadesTexto(String(item.unidades));
    setLinea(item.linea);
  };

  const guardarPieza = async () => {
    if (guardando) return;

    const precioNum = Number(precioTexto.replace(",", "."));
    const unidadesNum = parseInt(unidadesTexto, 10);

    if (
      !diseno.trim() ||
      !detalle.trim() ||
      !linea.trim() ||
      Number.isNaN(precioNum) ||
      precioNum <= 0 ||
      Number.isNaN(unidadesNum) ||
      unidadesNum < 0
    ) {
      Alert.alert(
        "Revisa los campos",
        "Completa el diseño, detalle, línea, un precio válido y las unidades.",
      );
      return;
    }

    const payload = {
      diseno: diseno.trim(),
      detalle: detalle.trim(),
      precio: precioNum,
      unidades: unidadesNum,
      linea: linea.trim(),
    };

    try {
      setGuardando(true);

      if (editandoId) {
        const refDoc = doc(db, COLECCION_PRODUCTOS, editandoId);
        await updateDoc(refDoc, payload);
      } else {
        await addDoc(collection(db, COLECCION_PRODUCTOS), {
          ...payload,
          creadoEn: Date.now(),
        });
      }

      limpiarFormulario();
    } catch (error) {
      console.error("Error al guardar en Firestore:", error);
      Alert.alert(
        "No se pudo guardar",
        "Ocurrió un problema al guardar el producto en Firestore.",
      );
    } finally {
      setGuardando(false);
    }
  };

  const eliminarPieza = async (id: string) => {
    try {
      const productoRef = doc(db, COLECCION_PRODUCTOS, id);
      await deleteDoc(productoRef);

      if (editandoId === id) {
        limpiarFormulario();
      }

      alert("Pieza eliminada correctamente.");
    } catch (error) {
      console.error("Error al eliminar en Firestore:", error);
      alert("Error al eliminar la pieza.");
    }
  };

  return (
    <View style={styles.background}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.container}>
          <View style={styles.topBar}>
            <View style={styles.headerLeft}>
              <Text style={styles.kicker}>COLECCIÓN & STOCK</Text>
              <Text style={styles.title}>Creaciones JASHFLOWER</Text>
              <Text style={styles.subtitle}>
                Registra y organiza tus piezas eternas hechas a mano.
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.mainGrid,
              esPantallaAncha && styles.mainGridHorizontal,
            ]}
          >
            <View
              style={[
                styles.formPanel,
                esPantallaAncha && styles.formCol,
                editandoId && styles.formPanelEditing,
              ]}
            >
              <View style={styles.formTopHeader}>
                <Text style={styles.panelTitle}>
                  {editandoId ? "Actualizar creación" : "Nueva creación"}
                </Text>
                {editandoId && (
                  <TouchableOpacity
                    onPress={limpiarFormulario}
                    style={styles.cancelEditBtn}
                  >
                    <Text style={styles.cancelEditText}>Cancelar</Text>
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Diseño o arreglo</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ej. Ramo Tulipanes Pastel"
                  placeholderTextColor="#9A838D"
                  value={diseno}
                  onChangeText={setDiseno}
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Detalle</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ej. Tamaño, color o presentación"
                  placeholderTextColor="#9A838D"
                  value={detalle}
                  onChangeText={setDetalle}
                />
              </View>

              <View style={styles.twoInputsRow}>
                <View style={[styles.fieldGroup, styles.halfField]}>
                  <Text style={styles.label}>Precio (S/)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="0.00"
                    placeholderTextColor="#9A838D"
                    keyboardType="decimal-pad"
                    value={precioTexto}
                    onChangeText={setPrecioTexto}
                  />
                </View>

                <View style={[styles.fieldGroup, styles.halfField]}>
                  <Text style={styles.label}>Unidades</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="0"
                    placeholderTextColor="#9A838D"
                    keyboardType="number-pad"
                    value={unidadesTexto}
                    onChangeText={setUnidadesTexto}
                  />
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Línea</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ej. Ramos, Llaveros, Macetas, Muñecos"
                  placeholderTextColor="#9A838D"
                  value={linea}
                  onChangeText={setLinea}
                />
              </View>

              <TouchableOpacity
                style={[
                  styles.saveButton,
                  guardando && styles.saveButtonDisabled,
                ]}
                activeOpacity={0.85}
                onPress={guardarPieza}
                disabled={guardando}
              >
                <Ionicons
                  name={
                    editandoId
                      ? "checkmark-circle-outline"
                      : "add-circle-outline"
                  }
                  size={18}
                  color="#FFFFFF"
                />
                <Text style={styles.saveButtonText}>
                  {guardando
                    ? "GUARDANDO..."
                    : editandoId
                      ? "GUARDAR CAMBIOS"
                      : "AGREGAR AL CATÁLOGO"}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.listPanel, esPantallaAncha && styles.listCol]}>
              <View style={styles.listHeader}>
                <Text style={styles.panelTitle}>Piezas en catálogo</Text>
              </View>

              {cargando ? (
                <View style={styles.emptyBox}>
                  <ActivityIndicator size="small" color="#8E3B5B" />
                  <Text style={styles.emptyText}>Cargando catálogo...</Text>
                </View>
              ) : piezas.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyText}>
                    Aún no hay piezas registradas en el catálogo.
                  </Text>
                </View>
              ) : (
                <View style={styles.cardsStack}>
                  {piezas.map((item) => {
                    const estaEditando = editandoId === item.id;

                    return (
                      <View
                        key={item.id}
                        style={[
                          styles.pieceCard,
                          estaEditando && styles.pieceCardActive,
                        ]}
                      >
                        <View style={styles.pieceAccentBar} />

                        <View style={styles.pieceContent}>
                          <Text style={styles.pieceTitle}>{item.diseno}</Text>

                          <Text style={styles.pieceDetail}>{item.detalle}</Text>

                          <View style={styles.pieceStatsBlock}>
                            <Text style={styles.piecePrice}>
                              S/ {item.precio.toFixed(0)}
                            </Text>
                            <Text style={styles.pieceStock}>
                              stock: {item.unidades}
                            </Text>
                            <Text style={styles.pieceLine}>{item.linea}</Text>
                          </View>

                          <View style={styles.pieceActions}>
                            <TouchableOpacity
                              style={styles.editBtn}
                              activeOpacity={0.85}
                              onPress={() => cargarParaEditar(item)}
                            >
                              <Text style={styles.editBtnText}>Editar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                              style={styles.deleteBtn}
                              activeOpacity={0.85}
                              onPress={() => eliminarPieza(item.id)}
                            >
                              <Text style={styles.deleteBtnText}>Eliminar</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    );
                  })}
                </View>
              )}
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
    paddingVertical: 28,
  },
  container: {
    width: "100%",
    maxWidth: 1080,
    gap: 22,
  },
  topBar: {
    backgroundColor: "#FCF8FA",
    borderRadius: 20,
    padding: 22,
    borderWidth: 1.5,
    borderColor: "#DFB4C5",
  },
  headerLeft: {
    gap: 3,
  },
  kicker: {
    fontSize: 11,
    fontWeight: "700",
    color: "#5E243B",
    letterSpacing: 1.6,
  },
  title: {
    fontSize: 25,
    fontWeight: "800",
    color: "#8E3B5B",
  },
  subtitle: {
    fontSize: 14.5,
    color: "#4B3C44",
  },
  mainGrid: {
    gap: 20,
  },
  mainGridHorizontal: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  formPanel: {
    backgroundColor: "#FCF8FA",
    borderRadius: 20,
    padding: 22,
    borderWidth: 1.5,
    borderColor: "#DFB4C5",
    gap: 14,
  },
  formPanelEditing: {
    borderColor: "#5E243B",
  },
  formCol: {
    width: "42%",
  },
  formTopHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#5E243B",
  },
  cancelEditBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#F5E6EC",
  },
  cancelEditText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#5E243B",
  },
  fieldGroup: {
    gap: 5,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#3F3038",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.2,
    borderColor: "#D8B0C0",
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
    fontSize: 14,
    color: "#2E2229",
  },
  twoInputsRow: {
    flexDirection: "row",
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
  saveButton: {
    backgroundColor: "#8E3B5B",
    borderRadius: 12,
    paddingVertical: 13,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginTop: 4,
  },
  saveButtonDisabled: {
    opacity: 0.65,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 13.5,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  listPanel: {
    gap: 14,
  },
  listCol: {
    flex: 1,
  },
  listHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  emptyBox: {
    backgroundColor: "#FCF8FA",
    borderRadius: 18,
    padding: 24,
    borderWidth: 1.2,
    borderColor: "#E2C2CF",
    alignItems: "center",
    gap: 8,
  },
  emptyText: {
    fontSize: 14,
    color: "#5B4A53",
  },
  cardsStack: {
    gap: 14,
  },
  pieceCard: {
    backgroundColor: "#FCF8FA",
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "#DFB4C5",
    flexDirection: "row",
    overflow: "hidden",
  },
  pieceCardActive: {
    borderColor: "#5E243B",
  },
  pieceAccentBar: {
    width: 6,
    backgroundColor: "#8E3B5B",
  },
  pieceContent: {
    flex: 1,
    padding: 18,
    gap: 8,
  },
  pieceTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#8E3B5B",
  },
  pieceDetail: {
    fontSize: 14,
    color: "#4B3C44",
  },
  pieceStatsBlock: {
    gap: 3,
    marginTop: 2,
  },
  piecePrice: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#2E2229",
  },
  pieceStock: {
    fontSize: 13.5,
    fontWeight: "700",
    color: "#3D3137",
  },
  pieceLine: {
    fontSize: 13.5,
    fontWeight: "600",
    color: "#5B4A53",
  },
  pieceActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 6,
  },
  editBtn: {
    flex: 1,
    backgroundColor: "#5E243B",
    borderRadius: 10,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  editBtnText: {
    color: "#FFFFFF",
    fontSize: 13.5,
    fontWeight: "700",
  },
  deleteBtn: {
    flex: 1,
    backgroundColor: "#F6ECEF",
    borderWidth: 1,
    borderColor: "#D8A4B7",
    borderRadius: 10,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteBtnText: {
    color: "#8E3B5B",
    fontSize: 13.5,
    fontWeight: "700",
  },
});
