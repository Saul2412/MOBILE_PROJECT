import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { AuthService } from "../services";
import styles from "../css/loginStyles";

function Login() {
  const navigation = useNavigation();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    carrera: "Ingeniería en Desarrollo y Gestión de Software",
  });
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const enviandoRef = useRef(false);

  const handleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.email.trim() || !formData.password) {
      Alert.alert(
        "Campos obligatorios",
        "Por favor complete los campos obligatorios",
      );
      return;
    }

    // Evita iniciar sesión dos veces por doble toque
    if (enviandoRef.current) return;
    enviandoRef.current = true;

    setLoading(true);

    try {
      const data = await AuthService.login({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (!data?.token || !data?.user) {
        Alert.alert(
          "Error al acceder",
          data?.message || "No se pudo iniciar sesión",
        );
        return;
      }

      // AppNavigation redirige a Catalog cuando cambia el usuario
      await login(data.user, data.token);
    } catch (error) {
      Alert.alert(
        "Error al acceder",
        error.message || "Credenciales inválidas o error de conexión",
      );
    } finally {
      enviandoRef.current = false;
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            {/* Marca */}
            <View style={styles.brandRow}>
              <View style={styles.logo}>
                <Ionicons name="basketball-outline" size={28} color="#ffffff" />
              </View>
              <View>
                <Text style={styles.brandName}>CampusPlay</Text>
                <Text style={styles.brandSub}>Deporte universitario</Text>
              </View>
            </View>

            {/* Encabezado */}
            <Text style={styles.eyebrow}>BIENVENIDO DE VUELTA</Text>
            <Text style={styles.title}>Todo listo para jugar.</Text>
            <Text style={styles.subtitle}>
              Accede al material deportivo de tu universidad en segundos.
            </Text>

            {/* Correo */}
            <View style={styles.group}>
              <Text style={styles.label}>Correo institucional</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color="#94a3b8"
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  value={formData.email}
                  onChangeText={(text) => handleChange("email", text)}
                  placeholder="nombre@universidad.edu"
                  placeholderTextColor="#94a3b8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Contraseña */}
            <View style={styles.group}>
              <Text style={styles.label}>Contraseña</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color="#94a3b8"
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  value={formData.password}
                  onChangeText={(text) => handleChange("password", text)}
                  placeholder="Mínimo 8 caracteres"
                  placeholderTextColor="#94a3b8"
                  secureTextEntry={!mostrarPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  onPress={() => setMostrarPassword((prev) => !prev)}
                  accessibilityLabel={
                    mostrarPassword
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                >
                  <Ionicons
                    name={mostrarPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color="#94a3b8"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Carrera */}
            <View style={styles.group}>
              <Text style={styles.label}>Carrera</Text>
              <View style={[styles.inputWrapper, styles.wrapperDisabled]}>
                <Ionicons
                  name="school-outline"
                  size={20}
                  color="#94a3b8"
                  style={styles.icon}
                />
                <TextInput
                  style={[styles.input, styles.inputDisabled]}
                  value={formData.carrera}
                  editable={false}
                  multiline
                />
              </View>
            </View>

            {/* Botón */}
            <TouchableOpacity
              style={[styles.button, loading && { opacity: 0.6 }]}
              onPress={handleSubmit}
              activeOpacity={0.8}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <>
                  <Text style={styles.buttonText}>Acceder</Text>
                  <Ionicons name="chevron-forward" size={18} color="#ffffff" />
                </>
              )}
            </TouchableOpacity>

            {/* Ir a registro */}
            <View style={styles.linkRow}>
              <Text style={styles.linkText}>¿Aún no tienes cuenta? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text style={styles.linkAction}>Crear cuenta</Text>
              </TouchableOpacity>
            </View>

            {/* Pie */}
            <View style={styles.footer}>
              <Ionicons
                name="shield-checkmark-outline"
                size={14}
                color="#94a3b8"
              />
              <Text style={styles.footerText}>
                Acceso protegido por tu institución
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default Login;
