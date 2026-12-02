import { StyleSheet, Platform } from "react-native";

export const COLORS = {
  background: "#F8FAFC",
  card: "#FFFFFF",
  border: "#E2E8F0",
  text: "#0F172A",
  secondary: "#64748B",
  auxiliary: "#94A3B8",
  primary: "#0EA5E9",
  pressed: "#0284C7",
  softBlueBg: "#E0F2FE",
  softBlueBorder: "#BAE6FD",
  success: "#22C55E",
  disabledBg: "#F1F5F9",
  disabledBorder: "#E2E8F0",
  disabledText: "#94A3B8",
};

export const catalogStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "android" ? 44 : 18,
    paddingBottom: 28,
  },

  // 1. Encabezado superior
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatarCircle: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: COLORS.softBlueBg,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#0284C7",
    fontSize: 16,
    fontWeight: "700",
  },
  greetingSub: {
    fontSize: 12,
    color: COLORS.secondary,
    marginBottom: 1,
  },
  greetingTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  bellDot: {
    position: "absolute",
    top: 10,
    right: 11,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#F97316",
  },

  // 2. Fila de búsqueda
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    gap: 10,
  },
  searchInputBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: COLORS.text,
  },
  filterResetBtn: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  filterResetBtnPressed: {
    backgroundColor: COLORS.pressed,
  },

  // 3. Eyebrow + Título + Contador
  sectionHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    color: COLORS.primary,
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: COLORS.text,
  },
  countText: {
    fontSize: 13,
    fontWeight: "500",
    color: COLORS.secondary,
  },

  // 4. Píldoras horizontales (antes del switch, igual a la captura)
  pillsScroll: {
    marginBottom: 14,
  },
  pillsContainer: {
    gap: 8,
    paddingRight: 8,
  },
  pill: {
    minHeight: 40,
    paddingHorizontal: 18,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  pillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  pillInactive: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.border,
  },
  pillTextActive: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  pillTextInactive: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "500",
  },

  // 5. Tarjeta del Switch
  switchCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
  },
  switchTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },
  switchSubtitle: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 2,
  },

  // 6. Tarjeta SportItemCard (layout horizontal exacto de la captura)
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 12,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cardMiddle: {
    flex: 1,
    marginRight: 10,
  },
  codeBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  itemCode: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.auxiliary,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  itemName: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 8,
  },
  stockInlineRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  progressTrack: {
    width: 64,
    height: 5,
    backgroundColor: "#E2E8F0",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.success,
    borderRadius: 3,
  },
  stockCountText: {
    fontSize: 11,
    color: COLORS.secondary,
  },
  stockCountBold: {
    fontWeight: "700",
    color: COLORS.text,
  },

  // Botón Solicitar (estilo celeste suave con texto azul) / Agotado
  actionBtn: {
    minHeight: 40,
    minWidth: 82,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  actionBtnActive: {
    backgroundColor: COLORS.softBlueBg,
    borderColor: COLORS.softBlueBorder,
  },
  actionBtnPressed: {
    backgroundColor: "#BAE6FD",
    borderColor: COLORS.primary,
  },
  actionBtnDisabled: {
    backgroundColor: COLORS.disabledBg,
    borderColor: COLORS.disabledBorder,
  },
  actionBtnTextActive: {
    color: "#0284C7",
    fontSize: 13,
    fontWeight: "700",
  },
  actionBtnTextDisabled: {
    color: COLORS.disabledText,
    fontSize: 13,
    fontWeight: "600",
  },

  // Estados de carga, error y vacío
  centerBox: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  stateText: {
    marginTop: 10,
    fontSize: 14,
    color: COLORS.secondary,
    textAlign: "center",
  },
  retryBtn: {
    marginTop: 14,
    minHeight: 44,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  retryBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
