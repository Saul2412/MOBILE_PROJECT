import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { catalogStyles } from "../css/catalogStyles";

const getSportVisual = (deporte = "", nombre = "") => {
  const key = `${deporte} ${nombre}`.toLowerCase().trim();

  if (key.includes("cono")) {
    return { bg: "#FEF3C7", color: "#D97706", lib: "mci", name: "cone" };
  }
  if (
    key.includes("pechera") ||
    key.includes("casaca") ||
    key.includes("uniforme")
  ) {
    return { bg: "#EDE9FE", color: "#7C3AED", lib: "ion", name: "shirt" };
  }
  if (key.includes("fútbol") || key.includes("futbol")) {
    return {
      bg: "#DCFCE7",
      color: "#15803D",
      lib: "ion",
      name: "football-outline",
    };
  }
  if (
    key.includes("básquet") ||
    key.includes("basquet") ||
    key.includes("baloncesto")
  ) {
    return {
      bg: "#FFEDD5",
      color: "#C2410C",
      lib: "ion",
      name: "basketball-outline",
    };
  }
  if (key.includes("volei") || key.includes("vólei")) {
    return { bg: "#DBEAFE", color: "#1D4ED8", lib: "mci", name: "volleyball" };
  }
  if (key.includes("tenis")) {
    return {
      bg: "#FEF3C7",
      color: "#B45309",
      lib: "ion",
      name: "tennisball-outline",
    };
  }
  if (key.includes("béisbol") || key.includes("beisbol")) {
    return {
      bg: "#FEF3C7",
      color: "#B45309",
      lib: "ion",
      name: "baseball-outline",
    };
  }
  return {
    bg: "#FEF3C7",
    color: "#B45309",
    lib: "ion",
    name: "fitness-outline",
  };
};

const getEstadoBadge = (estado = "") => {
  const upper = estado.toUpperCase().trim();
  if (upper === "NUEVO") {
    return { bg: "#DCFCE7", text: "#15803D", label: "NUEVO" };
  }
  if (upper === "DESGASTADO") {
    return { bg: "#FEF3C7", text: "#B45309", label: "DESGASTADO" };
  }
  return { bg: "#E0F2FE", text: "#0369A1", label: upper || "BUENO" };
};

export default function SportItemCard({ item, onSolicitar }) {
  const disponibles = Number(item?.disponibles ?? 0);
  const total = Number(item?.cantidadTotal ?? item?.total ?? disponibles);
  const isAvailable = disponibles > 0;

  const ratio = total > 0 ? Math.min(Math.max(disponibles / total, 0), 1) : 0;
  const widthPercent = `${Math.round(ratio * 100)}%`;

  const sportVisual = getSportVisual(item?.deporte, item?.nombre);
  const badgeStyle = getEstadoBadge(item?.estadoFisico);

  return (
    <View style={catalogStyles.card}>
      {/* Recuadro pastel izquierdo */}
      <View
        style={[catalogStyles.iconBox, { backgroundColor: sportVisual.bg }]}
      >
        {sportVisual.lib === "mci" ? (
          <MaterialCommunityIcons
            name={sportVisual.name}
            size={28}
            color={sportVisual.color}
          />
        ) : (
          <Ionicons
            name={sportVisual.name}
            size={28}
            color={sportVisual.color}
          />
        )}
      </View>

      {/* Centro: #CODIGO + Badge, Nombre, Barra verde + X/Y disp. */}
      <View style={catalogStyles.cardMiddle}>
        <View style={catalogStyles.codeBadgeRow}>
          <Text
            style={catalogStyles.itemCode}
          >{`#${item?.codigo || "S/C"}`}</Text>
          <View
            style={[catalogStyles.badge, { backgroundColor: badgeStyle.bg }]}
          >
            <Text style={[catalogStyles.badgeText, { color: badgeStyle.text }]}>
              {badgeStyle.label}
            </Text>
          </View>
        </View>

        <Text style={catalogStyles.itemName} numberOfLines={1}>
          {item?.nombre || "Artículo deportivo"}
        </Text>

        <View style={catalogStyles.stockInlineRow}>
          <View style={catalogStyles.progressTrack}>
            <View
              style={[catalogStyles.progressFill, { width: widthPercent }]}
            />
          </View>
          <Text style={catalogStyles.stockCountText}>
            <Text style={catalogStyles.stockCountBold}>{disponibles}</Text>
            {`/${total} disp.`}
          </Text>
        </View>
      </View>

      {/* Derecha: Botón Solicitar / Agotado */}
      <Pressable
        disabled={!isAvailable}
        onPress={() => onSolicitar && onSolicitar(item)}
        accessibilityRole="button"
        accessibilityLabel={
          isAvailable
            ? `Solicitar ${item?.nombre || "artículo"}`
            : `${item?.nombre || "artículo"} agotado`
        }
        style={({ pressed }) => [
          catalogStyles.actionBtn,
          !isAvailable
            ? catalogStyles.actionBtnDisabled
            : pressed
              ? catalogStyles.actionBtnPressed
              : catalogStyles.actionBtnActive,
        ]}
      >
        <Text
          style={
            isAvailable
              ? catalogStyles.actionBtnTextActive
              : catalogStyles.actionBtnTextDisabled
          }
        >
          {isAvailable ? "Solicitar" : "Agotado"}
        </Text>
      </Pressable>
    </View>
  );
}
