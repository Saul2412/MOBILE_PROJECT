import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";

const COLORS = {
  background: "#F8FAFC",
  card: "#FFFFFF",
  border: "#E2E8F0",
  text: "#0F172A",
  secondary: "#64748B",
  primary: "#0EA5E9",
  softBlueBg: "#E0F2FE",
  softBlueBorder: "#BAE6FD",
  dangerBg: "#FEF2F2",
  dangerBorder: "#FECACA",
  dangerText: "#DC2626",
};

export default function Profile() {
  const { user, logout } = useAuth();

  const fullName = (user?.nombre || "Estudiante UTR").trim();
  const email = user?.email || "correo@utr.edu.mx";
  const matricula = user?.matricula || "No registrada";
  const rolLabel = "ESTUDIANTE";

  const initials = fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const handleLogout = () => {
    Alert.alert("Cerrar sesión", "¿Seguro que deseas salir de tu cuenta?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Salir",
        style: "destructive",
        onPress: async () => {
          await logout();
        },
      },
    ]);
  };

  return (
    <View style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado de sección */}
        <Text style={styles.eyebrow}>CUENTA</Text>
        <Text style={styles.pageTitle}>Mi Perfil</Text>

        {/* Tarjeta principal del usuario */}
        <View style={styles.heroCard}>
          <View style={styles.avatarBox}>
            <Text style={styles.avatarText}>{initials || "U"}</Text>
          </View>

          <Text style={styles.userName}>{fullName}</Text>
          <Text style={styles.userEmail}>{email}</Text>

          <View style={[styles.roleBadge, styles.roleBadgeStudent]}>
            <Ionicons name="school-outline" size={14} color="#0284C7" />
            <Text style={[styles.roleText, { color: "#0284C7" }]}>
              {rolLabel}
            </Text>
          </View>
        </View>

        {/* Datos institucionales */}
        <Text style={styles.sectionLabel}>INFORMACIÓN DE LA CUENTA</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={[styles.iconPill, { backgroundColor: "#E0F2FE" }]}>
              <Ionicons name="person-outline" size={20} color="#0284C7" />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Nombre completo</Text>
              <Text style={styles.infoValue}>{fullName}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={[styles.iconPill, { backgroundColor: "#DCFCE7" }]}>
              <Ionicons name="mail-outline" size={20} color="#15803D" />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Correo institucional</Text>
              <Text style={styles.infoValue}>{email}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={[styles.iconPill, { backgroundColor: "#FEF3C7" }]}>
              <Ionicons name="card-outline" size={20} color="#B45309" />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Matrícula / ID</Text>
              <Text style={styles.infoValue}>{matricula}</Text>
            </View>
          </View>
        </View>

        {/* Botón cerrar sesión */}
        <Pressable
          onPress={handleLogout}
          accessibilityRole="button"
          accessibilityLabel="Cerrar sesión"
          style={({ pressed }) => [
            styles.logoutBtn,
            pressed && styles.logoutBtnPressed,
          ]}
        >
          <Ionicons
            name="log-out-outline"
            size={20}
            color={COLORS.dangerText}
          />
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "android" ? 44 : 20,
    paddingBottom: 32,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    color: COLORS.primary,
    marginBottom: 2,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 16,
  },
  heroCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  avatarBox: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: COLORS.softBlueBg,
    borderWidth: 1,
    borderColor: COLORS.softBlueBorder,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0284C7",
  },
  userName: {
    fontSize: 19,
    fontWeight: "700",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 13,
    color: COLORS.secondary,
    marginBottom: 12,
  },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  roleBadgeStudent: {
    backgroundColor: "#E0F2FE",
  },
  roleText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: COLORS.secondary,
    marginBottom: 8,
    marginLeft: 4,
  },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  iconPill: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 12,
    color: COLORS.secondary,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: COLORS.dangerBg,
    borderWidth: 1,
    borderColor: COLORS.dangerBorder,
  },
  logoutBtnPressed: {
    backgroundColor: "#FEE2E2",
  },
  logoutText: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.dangerText,
  },
});
