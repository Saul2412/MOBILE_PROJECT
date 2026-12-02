import React, { useState, useCallback, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { PrestamoService } from "../services";

export default function Loans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const hasLoadedRef = useRef(false);

  const fetchLoans = useCallback(async (mode = "initial") => {
    try {
      if (mode === "refresh") setRefreshing(true);
      else if (mode === "initial") setLoading(true);
      setError(null);

      const res = await PrestamoService.listar();
      const list = Array.isArray(res) ? res : res?.loans || [];
      setLoans(list);
    } catch (err) {
      setError(err?.message || "Error al cargar tus préstamos.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Carga al entrar a la pestaña; así se ve un préstamo recién solicitado.
  // Después de la primera carga, el refresco es silencioso.
  useFocusEffect(
    useCallback(() => {
      fetchLoans(hasLoadedRef.current ? "silent" : "initial");
      hasLoadedRef.current = true;
    }, [fetchLoans]),
  );

  const formatHora = (iso) => {
    if (!iso) return "Sin fecha";
    try {
      const date = new Date(iso);
      return date.toLocaleString("es-MX", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  };

  const renderLoanItem = ({ item }) => {
    const estatus = (item?.estatus || "ACTIVO").toUpperCase();
    const isActivo = estatus === "ACTIVO";
    const itemName =
      typeof item?.item === "string"
        ? item.item
        : item?.item?.nombre || "Material";

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.itemTitle} numberOfLines={1}>
            {itemName}
          </Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: isActivo ? "#DCFCE7" : "#E2E8F0" },
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                { color: isActivo ? "#15803D" : "#475569" },
              ]}
            >
              {estatus}
            </Text>
          </View>
        </View>

        <Text style={styles.detailLine}>
          Cantidad solicitada:{" "}
          <Text style={styles.bold}>{item?.cantidad ?? 1}</Text>
        </Text>
        <Text style={styles.detailLine}>
          Cancha / Actividad:{" "}
          <Text style={styles.bold}>
            {item?.canchaOActividad || "No especificada"}
          </Text>
        </Text>
        <Text style={styles.detailLine}>
          Hora de salida:{" "}
          <Text style={styles.bold}>{formatHora(item?.horaSalida)}</Text>
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={loading || error ? [] : loans}
        keyExtractor={(item, idx) => String(item?.loanId ?? item?.id ?? idx)}
        renderItem={renderLoanItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchLoans("refresh")}
            colors={["#0EA5E9"]}
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.eyebrow}>HISTORIAL</Text>
            <Text style={styles.title}>Mis Préstamos Deportivos</Text>
          </View>
        }
        ListEmptyComponent={() => {
          if (loading) {
            return (
              <View style={styles.centerBox}>
                <ActivityIndicator size="large" color="#0EA5E9" />
                <Text style={styles.stateText}>Cargando préstamos...</Text>
              </View>
            );
          }
          if (error) {
            return (
              <View style={styles.centerBox}>
                <Ionicons
                  name="alert-circle-outline"
                  size={34}
                  color="#EF4444"
                />
                <Text style={styles.stateText}>{error}</Text>
                <Pressable
                  onPress={() => fetchLoans("initial")}
                  style={styles.retryBtn}
                >
                  <Text style={styles.retryText}>Reintentar</Text>
                </Pressable>
              </View>
            );
          }
          return (
            <View style={styles.centerBox}>
              <Ionicons name="clipboard-outline" size={34} color="#94A3B8" />
              <Text style={styles.stateText}>
                Aún no tienes préstamos registrados.
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  listContent: {
    padding: 16,
    paddingTop: Platform.OS === "android" ? 42 : 16,
    paddingBottom: 28,
  },
  header: { marginBottom: 16 },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0EA5E9",
    letterSpacing: 1,
  },
  title: { fontSize: 22, fontWeight: "700", color: "#0F172A", marginTop: 2 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    gap: 8,
  },
  itemTitle: { flex: 1, fontSize: 16, fontWeight: "700", color: "#0F172A" },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontSize: 11, fontWeight: "700" },
  detailLine: { fontSize: 13, color: "#64748B", marginBottom: 4 },
  bold: { color: "#0F172A", fontWeight: "600" },
  centerBox: { alignItems: "center", paddingVertical: 40 },
  stateText: {
    marginTop: 10,
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
  },
  retryBtn: {
    marginTop: 12,
    minHeight: 44,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: "#0EA5E9",
    alignItems: "center",
    justifyContent: "center",
  },
  retryText: { color: "#FFFFFF", fontWeight: "600" },
});
