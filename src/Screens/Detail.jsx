import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PrestamoService } from "../services";

export default function Detail({ route, navigation }) {
  const item = route?.params?.item || {};
  const disponibles = Number(item?.disponibles ?? 0);

  const [cantidad, setCantidad] = useState("1");
  const [canchaOActividad, setCanchaOActividad] = useState("");
  const [loading, setLoading] = useState(false);
  const enviandoRef = useRef(false);

  const handleChangeCantidad = (text) => {
    const clean = text.replace(/[^0-9]/g, "");
    setCantidad(clean);
  };

  const handleChangeActividad = (text) => {
    setCanchaOActividad(text);
  };

  const handleSubmit = async () => {
    const qty = Number(cantidad);

    if (!qty || qty < 1) {
      Alert.alert("Cantidad inválida", "Debes solicitar al menos 1 unidad.");
      return;
    }
    if (qty > disponibles) {
      Alert.alert(
        "Stock insuficiente",
        `Solo hay ${disponibles} unidades disponibles de este artículo.`,
      );
      return;
    }
    if (!canchaOActividad.trim()) {
      Alert.alert(
        "Campo requerido",
        "Indica la cancha o actividad donde utilizarás el material.",
      );
      return;
    }

    // Evita registrar el mismo préstamo dos veces por doble toque
    if (enviandoRef.current) return;
    enviandoRef.current = true;

    try {
      setLoading(true);
      await PrestamoService.solicitar({
        itemId: item.id,
        cantidad: qty,
        canchaOActividad: canchaOActividad.trim(),
      });

      Alert.alert(
        "Préstamo registrado",
        `Se registró el préstamo de ${qty}x ${item.nombre}.`,
        [
          {
            text: "Aceptar",
            onPress: () =>
              navigation.navigate("Catalog", {
                screen: "Inventario",
                params: {
                  requestedItem: { id: item.id, cantidad: qty },
                },
              }),
          },
        ],
      );
    } catch (err) {
      Alert.alert(
        "Error al solicitar",
        err?.message || "No se pudo registrar el préstamo.",
      );
    } finally {
      enviandoRef.current = false;
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Botón regresar */}
      <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={22} color="#0F172A" />
        <Text style={styles.backText}>Volver al catálogo</Text>
      </Pressable>

      {/* Tarjeta de detalle del material */}
      <View style={styles.card}>
        <Text style={styles.code}>#{item?.codigo || "S/C"}</Text>
        <Text style={styles.title}>{item?.nombre || "Material Deportivo"}</Text>

        <View style={styles.metaRow}>
          <View style={styles.metaBadge}>
            <Text style={styles.metaLabel}>Disciplina</Text>
            <Text style={styles.metaValue}>{item?.deporte || "General"}</Text>
          </View>
          <View style={styles.metaBadge}>
            <Text style={styles.metaLabel}>Estado Físico</Text>
            <Text style={styles.metaValue}>
              {item?.estadoFisico || "BUENO"}
            </Text>
          </View>
          <View style={styles.metaBadge}>
            <Text style={styles.metaLabel}>Disponibles</Text>
            <Text style={[styles.metaValue, { color: "#15803D" }]}>
              {disponibles}
            </Text>
          </View>
        </View>
      </View>

      {/* Formulario de solicitud */}
      <View style={styles.card}>
        <Text style={styles.formTitle}>Datos de la Solicitud</Text>

        <Text style={styles.label}>
          Cantidad a solicitar (Máx. {disponibles})
        </Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={cantidad}
          onChangeText={handleChangeCantidad}
          placeholder="Ej. 2"
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.label}>Cancha o Actividad</Text>
        <TextInput
          style={styles.input}
          value={canchaOActividad}
          onChangeText={handleChangeActividad}
          placeholder="Ej. Cancha 2 - Torneo Interno"
          placeholderTextColor="#94A3B8"
        />

        <Pressable
          disabled={loading || disponibles <= 0}
          onPress={handleSubmit}
          style={[
            styles.submitBtn,
            (loading || disponibles <= 0) && styles.submitBtnDisabled,
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitText}>Confirmar Préstamo</Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  content: {
    padding: 16,
    paddingTop: Platform.OS === "android" ? 42 : 16,
    paddingBottom: 32,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 44,
    marginBottom: 12,
    gap: 8,
  },
  backText: { fontSize: 15, fontWeight: "600", color: "#0F172A" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 16,
  },
  code: { fontSize: 12, fontWeight: "600", color: "#94A3B8", marginBottom: 4 },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 14,
  },
  metaRow: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  metaBadge: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  metaLabel: { fontSize: 11, color: "#64748B", marginBottom: 2 },
  metaValue: { fontSize: 13, fontWeight: "700", color: "#0F172A" },
  formTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 14,
  },
  label: { fontSize: 13, fontWeight: "600", color: "#334155", marginBottom: 6 },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 46,
    fontSize: 14,
    color: "#0F172A",
    marginBottom: 14,
  },
  submitBtn: {
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: "#0EA5E9",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
  },
  submitBtnDisabled: { backgroundColor: "#94A3B8" },
  submitText: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" },
});
