import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  Pressable,
  Switch,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import { MaterialService } from "../services";
import SportItemCard from "../components/SportItemCard";
import { catalogStyles, COLORS } from "../css/catalogStyles";

const FALLBACK_ITEMS = [
  {
    id: 1,
    codigo: "FUT-01",
    nombre: "Balón de fútbol",
    deporte: "Fútbol",
    estadoFisico: "NUEVO",
    disponibles: 8,
    cantidadTotal: 10,
  },
  {
    id: 2,
    codigo: "BAS-04",
    nombre: "Balón de básquetbol",
    deporte: "Básquetbol",
    estadoFisico: "BUENO",
    disponibles: 5,
    cantidadTotal: 8,
  },
  {
    id: 3,
    codigo: "VOL-02",
    nombre: "Balón de voleibol",
    deporte: "Voleibol",
    estadoFisico: "BUENO",
    disponibles: 6,
    cantidadTotal: 6,
  },
  {
    id: 4,
    codigo: "FUT-08",
    nombre: "Conos de entrenamiento",
    deporte: "Fútbol",
    estadoFisico: "DESGASTADO",
    disponibles: 12,
    cantidadTotal: 20,
  },
  {
    id: 5,
    codigo: "BAS-11",
    nombre: "Pechera deportiva",
    deporte: "Básquetbol",
    estadoFisico: "NUEVO",
    disponibles: 0,
    cantidadTotal: 12,
  },
];

function extractArrayFromResponse(res) {
  if (Array.isArray(res)) return res;
  if (!res || typeof res !== "object") return [];

  if (Array.isArray(res.items)) return res.items;
  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray(res.data?.items)) return res.data.items;
  if (Array.isArray(res.result)) return res.result;
  if (Array.isArray(res.materials)) return res.materials;

  for (const key of Object.keys(res)) {
    if (Array.isArray(res[key])) return res[key];
  }
  return [];
}

function normalizeSportsList(response) {
  const rawList = extractArrayFromResponse(response);
  const sourceList = rawList.length > 0 ? rawList : FALLBACK_ITEMS;

  return sourceList.map((it, idx) => ({
    ...it,
    id: it.id ?? it._id ?? idx + 1,
    codigo: it.codigo ?? it.code ?? `ART-${idx + 1}`,
    nombre: it.nombre ?? it.name ?? "Material deportivo",
    deporte: it.deporte ?? it.sport ?? it.categoria ?? "General",
    estadoFisico: it.estadoFisico ?? it.estado_fisico ?? it.estado ?? "BUENO",
    disponibles: Number(it.disponibles ?? it.disponible ?? it.stock ?? 0),
    cantidadTotal: Number(
      it.cantidadTotal ?? it.cantidad_total ?? it.total ?? it.disponibles ?? 0,
    ),
  }));
}

export default function Catalog({ navigation, route }) {
  const { user } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const [searchText, setSearchText] = useState("");
  const [selectedSport, setSelectedSport] = useState("Todos");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const handleManualReload = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      const response = await MaterialService.listar();
      setItems(normalizeSportsList(response));
    } catch (err) {
      setError(err?.message || "No se pudo cargar el inventario deportivo.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Carga inicial una sola vez; el resto se actualiza en memoria
  const cargaInicialRef = useRef(false);
  useEffect(() => {
    if (cargaInicialRef.current) return;
    cargaInicialRef.current = true;
    handleManualReload(false);
  }, []);

  // Descuento instantáneo cuando Detail avisa que se realizó un préstamo
  useEffect(() => {
    const requested = route?.params?.requestedItem;
    if (!requested?.id) return;

    const qty = Number(requested.cantidad || 1);

    // Se difiere para no llamar setState de forma síncrona dentro del efecto
    Promise.resolve().then(() => {
      setItems((prev) =>
        prev.map((it) =>
          String(it.id) === String(requested.id)
            ? {
                ...it,
                disponibles: Math.max(0, Number(it.disponibles) - qty),
              }
            : it,
        ),
      );
      navigation.setParams({ requestedItem: undefined });
    });
  }, [route?.params?.requestedItem, navigation]);

  const handleSelect = (item) => {
    navigation.navigate("Detail", { item });
  };

  const handleResetFilters = () => {
    setSearchText("");
    setSelectedSport("Todos");
    setOnlyAvailable(false);
  };

  const sportsList = useMemo(() => {
    const unique = new Set();
    items.forEach((it) => {
      if (it?.deporte && typeof it.deporte === "string") {
        unique.add(it.deporte.trim());
      }
    });
    const sorted = Array.from(unique).sort((a, b) => a.localeCompare(b, "es"));
    return ["Todos", ...sorted];
  }, [items]);

  const filteredItems = useMemo(() => {
    const query = searchText.toLowerCase().trim();

    return items.filter((it) => {
      const disp = Number(it?.disponibles ?? 0);
      if (onlyAvailable && disp <= 0) return false;

      if (
        selectedSport !== "Todos" &&
        (it?.deporte || "").trim() !== selectedSport
      ) {
        return false;
      }

      if (query.length > 0) {
        const nombre = (it?.nombre || "").toLowerCase();
        const codigo = (it?.codigo || "").toLowerCase();
        if (!nombre.includes(query) && !codigo.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [items, searchText, selectedSport, onlyAvailable]);

  const fullName = (user?.nombre || "Estudiante UTR").trim();
  const nameParts = fullName.split(/\s+/);
  const firstName = nameParts[0] || "Estudiante";
  const initials = nameParts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const renderHeader = () => (
    <View>
      <View style={catalogStyles.headerRow}>
        <View style={catalogStyles.headerLeft}>
          <View style={catalogStyles.avatarCircle}>
            <Text style={catalogStyles.avatarText}>{initials || "U"}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={catalogStyles.greetingSub}>¿Qué necesitas hoy?</Text>
            <Text style={catalogStyles.greetingTitle} numberOfLines={1}>
              {`Hola, ${firstName}`}
            </Text>
          </View>
        </View>
      </View>

      <View style={catalogStyles.searchRow}>
        <View style={catalogStyles.searchInputBox}>
          <Ionicons name="search-outline" size={20} color={COLORS.auxiliary} />
          <TextInput
            style={catalogStyles.searchInput}
            placeholder="Buscar material o código"
            placeholderTextColor={COLORS.auxiliary}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <Pressable
          onPress={handleResetFilters}
          accessibilityRole="button"
          accessibilityLabel="Limpiar filtros"
          style={({ pressed }) => [
            catalogStyles.filterResetBtn,
            pressed && catalogStyles.filterResetBtnPressed,
          ]}
        >
          <Ionicons name="filter-outline" size={22} color="#FFFFFF" />
        </Pressable>
      </View>

      <View style={catalogStyles.sectionHeader}>
        <View>
          <Text style={catalogStyles.eyebrow}>INVENTARIO</Text>
          <Text style={catalogStyles.sectionTitle}>Material disponible</Text>
        </View>
        <Text style={catalogStyles.countText}>
          {`${filteredItems.length} artículos`}
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={catalogStyles.pillsScroll}
        contentContainerStyle={catalogStyles.pillsContainer}
      >
        {sportsList.map((sport) => {
          const isActive = selectedSport === sport;
          return (
            <Pressable
              key={sport}
              onPress={() => setSelectedSport(sport)}
              accessibilityRole="button"
              style={[
                catalogStyles.pill,
                isActive
                  ? catalogStyles.pillActive
                  : catalogStyles.pillInactive,
              ]}
            >
              <Text
                style={
                  isActive
                    ? catalogStyles.pillTextActive
                    : catalogStyles.pillTextInactive
                }
              >
                {sport}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={catalogStyles.switchCard}>
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text style={catalogStyles.switchTitle}>Solo disponibles</Text>
          <Text style={catalogStyles.switchSubtitle}>
            Ocultar artículos sin stock
          </Text>
        </View>
        <Switch
          value={onlyAvailable}
          onValueChange={setOnlyAvailable}
          trackColor={{ false: "#CBD5E1", true: "#7DD3FC" }}
          thumbColor="#FFFFFF"
        />
      </View>
    </View>
  );

  const renderEmptyComponent = () => {
    if (loading) {
      return (
        <View style={catalogStyles.centerBox}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={catalogStyles.stateText}>
            Cargando inventario deportivo...
          </Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={catalogStyles.centerBox}>
          <Ionicons name="alert-circle-outline" size={36} color="#EF4444" />
          <Text style={catalogStyles.stateText}>{error}</Text>
          <Pressable
            disabled={loading}
            onPress={() => handleManualReload(false)}
            style={catalogStyles.retryBtn}
          >
            <Text style={catalogStyles.retryBtnText}>Reintentar</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <View style={catalogStyles.centerBox}>
        <Ionicons name="cube-outline" size={36} color={COLORS.auxiliary} />
        <Text style={catalogStyles.stateText}>
          No hay artículos para mostrar
        </Text>
      </View>
    );
  };

  return (
    <View style={catalogStyles.safeArea}>
      <FlatList
        data={loading || error ? [] : filteredItems}
        keyExtractor={(item, index) => String(item?.id ?? index)}
        renderItem={({ item }) => (
          <SportItemCard item={item} onSolicitar={handleSelect} />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyComponent}
        contentContainerStyle={catalogStyles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => handleManualReload(true)}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      />
    </View>
  );
}
