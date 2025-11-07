import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Alert,
  StyleSheet,
  Modal,
  Platform,
  UIManager,
} from "react-native";
import { ThemeContext } from "../../src/context/ThemeContext";
import MapaPatio from "../../components/MapaPatio";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const modelosDisponiveis = [
  { nome: "Mottu Sport" },
  { nome: "Mottu E" },
  { nome: "Mottu Pop" },
];

const categoriasDisponiveis = ["aluguel", "aquisição", "mecânica"];

function gerarCodigoAleatorio() {
  return "MOTO-" + Math.floor(Math.random() * 1000000);
}

function gerarCoordsESP() {
  const espArray = [];
  for (let i = 0; i < 5; i++) {
    espArray.push({
      id: `ESP${i + 1}`,
      x: Math.random() * 90,
      y: Math.random() * 90,
    });
  }
  return espArray;
}

export default function Motos() {
  const { temaEscuro, idioma } = useContext(ThemeContext);
  const [motos, setMotos] = useState([]);
  const [patios, setPatios] = useState([]);
  const [mostrarCadastro, setMostrarCadastro] = useState(false);
  const [motoSelecionada, setMotoSelecionada] = useState(null);
  const [mostrarMapa, setMostrarMapa] = useState(false);
  const [mostrarSubModal, setMostrarSubModal] = useState(false);

  const [placa, setPlaca] = useState("");
  const [chassi, setChassi] = useState("");
  const [modelo, setModelo] = useState("");
  const [categoria, setCategoria] = useState("");
  const [codigo, setCodigo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [patioSelecionado, setPatioSelecionado] = useState(null);
  const [novoPatioSelecionado, setNovoPatioSelecionado] = useState(null);

  const tema = temaEscuro
    ? {
        fundo: "#1f2937",
        texto: "#fff",
        card: "#374151",
        border: "#2563eb",
        btnPrimary: "#3b82f6",
        btnDanger: "#ef4444",
        secundario: "#9ca3af",
      }
    : {
        fundo: "#f5f5f5",
        texto: "#000",
        card: "#fff",
        border: "#3b82f6",
        btnPrimary: "#3b82f6",
        btnDanger: "#ef4444",
        secundario: "#6b7280",
      };

  const t = {
    cadastrar:
      idioma === "pt"
        ? "➕ Cadastrar Nova Moto"
        : idioma === "es"
        ? "➕ Registrar Nueva Moto"
        : "➕ Add New Bike",
    cancelar:
      idioma === "pt"
        ? "✖️ Cancelar Cadastro"
        : idioma === "es"
        ? "✖️ Cancelar Registro"
        : "✖️ Cancel",
    localizar:
      idioma === "pt"
        ? "🗺️ Localizar Moto"
        : idioma === "es"
        ? "🗺️ Localizar Moto"
        : "🗺️ Locate Bike",
    fechar:
      idioma === "pt"
        ? "✖️ Fechar"
        : idioma === "es"
        ? "✖️ Cerrar"
        : "✖️ Close",
    enviarMecanica:
      idioma === "pt" ? "🔧 Enviar para Mecânica" : "🔧 Enviar a Mecánica",
    voltarPatio:
      idioma === "pt" ? "🏍️ Voltar para Pátio" : "🏍️ Volver al Patio",
    removerMoto: idioma === "pt" ? "🗑️ Remover Moto" : "🗑️ Eliminar Moto",
  };

  useEffect(() => {
    setPatios([
      { id: 1, nome: "Pátio Central" },
      { id: 2, nome: "Pátio Zona Leste" },
    ]);
  }, []);

  const registrar = () => {
    if (!modelo || !categoria || !patioSelecionado) {
      Alert.alert(
        "Campos obrigatórios",
        "Modelo, Categoria e Pátio são obrigatórios."
      );
      return;
    }

    const codigoFinal = codigo || gerarCodigoAleatorio();
    const pos = gerarCoordsESP()[0];

    const novaMoto = {
      id: Date.now(),
      placa,
      chassi,
      modelo,
      categoria,
      codigo: codigoFinal,
      descricao,
      patio: patioSelecionado,
      localizacao: pos,
      status: "patio",
    };

    setMotos((prev) => [...prev, novaMoto]);
    Alert.alert("✅ Sucesso", "Moto cadastrada!");
    setPlaca("");
    setChassi("");
    setModelo("");
    setCategoria("");
    setCodigo("");
    setDescricao("");
    setPatioSelecionado(null);
    setMostrarCadastro(false);
  };

  const abrirModal = (moto) => {
    setMotoSelecionada(moto);
    setMostrarMapa(false);
    setMostrarSubModal(false);
  };

  const atualizarLocalizacao = (moto) => {
    const espCoords = gerarCoordsESP();
    const pos = espCoords[Math.floor(Math.random() * espCoords.length)];
    setMotoSelecionada({ ...moto, localizacao: pos });
    setMotos((prev) =>
      prev.map((m) => (m.id === moto.id ? { ...m, localizacao: pos } : m))
    );
    Alert.alert("📍 Localização atualizada", `Nova posição da moto atribuída!`);
  };

  const enviarParaMecanica = () => {
    setMotoSelecionada({ ...motoSelecionada, status: "mecanica" });
    setMotos((prev) =>
      prev.map((m) =>
        m.id === motoSelecionada.id ? { ...m, status: "mecanica" } : m
      )
    );
    Alert.alert("Status alterado", "Moto enviada para a mecânica!");
  };

  const abrirSubModalPatio = () => {
    if (motoSelecionada.status !== "mecanica") {
      Alert.alert(
        "Atenção",
        "Só é possível voltar para o pátio quando estiver na mecânica."
      );
      return;
    }
    setMostrarSubModal(true);
  };

  const voltarParaPatio = () => {
    if (!novoPatioSelecionado) {
      Alert.alert("Selecione um pátio para retornar");
      return;
    }
    const pos = gerarCoordsESP()[0];
    setMotoSelecionada({
      ...motoSelecionada,
      status: "patio",
      patio: novoPatioSelecionado,
      localizacao: pos,
    });
    setMotos((prev) =>
      prev.map((m) =>
        m.id === motoSelecionada.id
          ? {
              ...m,
              status: "patio",
              patio: novoPatioSelecionado,
              localizacao: pos,
            }
          : m
      )
    );
    setMostrarSubModal(false);
    Alert.alert("🏍️ Sucesso", "Moto voltou para o pátio!");
  };

  const removerMoto = () => {
    Alert.alert("Remover Moto", "Tem certeza que deseja remover esta moto?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Remover",
        style: "destructive",
        onPress: () => {
          setMotos((prev) => prev.filter((m) => m.id !== motoSelecionada.id));
          setMotoSelecionada(null);
          Alert.alert("Removida", "Moto removida com sucesso!");
        },
      },
    ]);
  };

  const renderTituloMoto = (item) => {
    if (item.placa || item.chassi) {
      return `${item.placa || ""}${item.placa && item.chassi ? " / " : ""}${
        item.chassi || ""
      }`;
    }
    return item.codigo;
  };

  return (
    <View style={[styles.container, { backgroundColor: tema.fundo }]}>
      <TouchableOpacity
        style={[
          styles.btnCadastroTopo,
          { backgroundColor: tema.btnPrimary, borderColor: tema.border },
        ]}
        onPress={() => setMostrarCadastro(!mostrarCadastro)}
      >
        <Text style={styles.btnText}>
          {mostrarCadastro ? t.cancelar : t.cadastrar}
        </Text>
      </TouchableOpacity>

      {mostrarCadastro && (
        <ScrollView
          style={[styles.cardCadastro, { backgroundColor: tema.card }]}
        >
          <Text style={[styles.titulo, { color: tema.btnPrimary }]}>
            📋 Cadastrar Nova Moto
          </Text>

          <TextInput
            style={[
              styles.input,
              { borderColor: tema.border, color: tema.texto },
            ]}
            placeholder="Placa"
            placeholderTextColor={tema.secundario}
            value={placa}
            onChangeText={setPlaca}
          />
          <TextInput
            style={[
              styles.input,
              { borderColor: tema.border, color: tema.texto },
            ]}
            placeholder="Chassi"
            placeholderTextColor={tema.secundario}
            value={chassi}
            onChangeText={setChassi}
          />
          <TextInput
            style={[
              styles.input,
              { borderColor: tema.border, color: tema.texto },
            ]}
            placeholder="Código (opcional)"
            placeholderTextColor={tema.secundario}
            value={codigo}
            onChangeText={setCodigo}
          />

          <Text style={[styles.label, { color: tema.btnPrimary }]}>Modelo</Text>
          {modelosDisponiveis.map((m) => (
            <TouchableOpacity
              key={m.nome}
              style={[
                styles.btnOpcao,
                {
                  borderColor:
                    modelo === m.nome ? tema.btnPrimary : tema.secundario,
                },
              ]}
              onPress={() => setModelo(m.nome)}
            >
              <Text style={[styles.opcaoTitulo, { color: tema.texto }]}>
                {m.nome}
              </Text>
            </TouchableOpacity>
          ))}

          <Text style={[styles.label, { color: tema.btnPrimary }]}>
            Categoria
          </Text>
          <View style={styles.categorias}>
            {categoriasDisponiveis.map((tipo) => (
              <TouchableOpacity
                key={tipo}
                style={[
                  styles.categoriaBtn,
                  {
                    borderColor:
                      categoria === tipo ? tema.btnPrimary : tema.secundario,
                  },
                ]}
                onPress={() => setCategoria(tipo)}
              >
                <Text style={[styles.categoriaText, { color: tema.texto }]}>
                  {tipo.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.label, { color: tema.btnPrimary }]}>Pátio</Text>
          <View style={styles.categorias}>
            {patios.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={[
                  styles.categoriaBtn,
                  {
                    borderColor:
                      patioSelecionado?.id === p.id
                        ? tema.btnPrimary
                        : tema.secundario,
                  },
                ]}
                onPress={() => setPatioSelecionado(p)}
              >
                <Text style={[styles.categoriaText, { color: tema.texto }]}>
                  {p.nome}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.label, { color: tema.btnPrimary }]}>
            Descrição
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                minHeight: 60,
                borderColor: tema.btnPrimary,
                color: tema.texto,
                backgroundColor: tema.card,
              },
            ]}
            placeholder="Descrição (opcional)"
            placeholderTextColor={tema.secundario}
            value={descricao}
            onChangeText={setDescricao}
            multiline
          />

          <TouchableOpacity
            style={[styles.btnSalvar, { backgroundColor: tema.btnPrimary }]}
            onPress={registrar}
          >
            <Text style={styles.btnText}>📍 Registrar</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      <FlatList
        data={motos}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.motoItem,
              {
                borderLeftColor:
                  item.status === "mecanica"
                    ? "red"
                    : item.status === "patio"
                    ? "green"
                    : "yellow",
              },
            ]}
            onPress={() => abrirModal(item)}
          >
            <Text style={[styles.motoTitulo, { color: tema.texto }]}>
              {renderTituloMoto(item)}
            </Text>
            <Text style={{ color: tema.texto, marginTop: 4 }}>
              Modelo: {item.modelo}
            </Text>
            <Text style={{ color: tema.texto, marginTop: 4 }}>
              Pátio: {item.patio.nome}
            </Text>
            <Text style={{ color: tema.texto, marginTop: 4 }}>
              Status: {item.status}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* MODAL DETALHES */}
      <Modal visible={!!motoSelecionada} animationType="slide" transparent>
        <View style={styles.modalFundo}>
          <View style={[styles.modalBox, { backgroundColor: tema.card }]}>
            {/* === Tela principal === */}
            {motoSelecionada && !mostrarMapa && !mostrarSubModal && (
              <>
                <Text style={[styles.modalTitulo, { color: tema.texto }]}>
                  {renderTituloMoto(motoSelecionada)}
                </Text>
                {motoSelecionada.descricao ? (
                  <Text style={{ color: tema.texto, marginBottom: 10 }}>
                    {motoSelecionada.descricao}
                  </Text>
                ) : (
                  <Text style={{ color: tema.secundario, marginBottom: 10 }}>
                    Sem descrição
                  </Text>
                )}
                <Text style={{ color: tema.texto, marginBottom: 10 }}>
                  Pátio: {motoSelecionada.patio.nome}
                </Text>
                <Text style={{ color: tema.texto, marginBottom: 10 }}>
                  Status: {motoSelecionada.status}
                </Text>

                <TouchableOpacity
                  style={[
                    styles.btnPrimary,
                    { backgroundColor: tema.btnPrimary },
                  ]}
                  onPress={() => atualizarLocalizacao(motoSelecionada)}
                >
                  <Text style={styles.btnText}>
                    📌 Atualizar Localização (ESP)
                  </Text>
                </TouchableOpacity>

                {motoSelecionada.localizacao && (
                  <TouchableOpacity
                    style={[
                      styles.btnPrimary,
                      { backgroundColor: tema.btnPrimary },
                    ]}
                    onPress={() => setMostrarMapa(true)}
                  >
                    <Text style={styles.btnText}>{t.localizar}</Text>
                  </TouchableOpacity>
                )}

                {motoSelecionada.status === "patio" && (
                  <TouchableOpacity
                    style={[
                      styles.btnPrimary,
                      { backgroundColor: tema.btnPrimary },
                    ]}
                    onPress={enviarParaMecanica}
                  >
                    <Text style={styles.btnText}>{t.enviarMecanica}</Text>
                  </TouchableOpacity>
                )}

                {motoSelecionada.status === "mecanica" && (
                  <TouchableOpacity
                    style={[
                      styles.btnPrimary,
                      { backgroundColor: tema.btnPrimary },
                    ]}
                    onPress={abrirSubModalPatio}
                  >
                    <Text style={styles.btnText}>{t.voltarPatio}</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={[
                    styles.btnDanger,
                    { backgroundColor: tema.btnDanger },
                  ]}
                  onPress={removerMoto}
                >
                  <Text style={styles.btnText}>{t.removerMoto}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.btnSecondary,
                    { backgroundColor: tema.btnPrimary },
                  ]}
                  onPress={() => setMotoSelecionada(null)}
                >
                  <Text style={styles.btnText}>{t.fechar}</Text>
                </TouchableOpacity>
              </>
            )}

            {/* === Tela do mapa === */}
            {mostrarMapa && (
              <ScrollView contentContainerStyle={{ alignItems: "center" }}>
                <MapaPatio
                  motos={motos}
                  motoDestacada={motoSelecionada}
                  onFechar={() => setMostrarMapa(false)}
                />
              </ScrollView>
            )}

            {/* === Tela de seleção de novo pátio === */}
            {mostrarSubModal && (
              <View>
                <Text style={[styles.modalTitulo, { color: tema.texto }]}>
                  Selecione o novo pátio
                </Text>
                {patios.map((p) => (
                  <TouchableOpacity
                    key={p.id}
                    style={[
                      styles.categoriaBtn,
                      {
                        borderColor:
                          novoPatioSelecionado?.id === p.id
                            ? tema.btnPrimary
                            : tema.secundario,
                        borderWidth: 1,
                        marginVertical: 5,
                      },
                    ]}
                    onPress={() => setNovoPatioSelecionado(p)}
                  >
                    <Text style={{ color: tema.texto, textAlign: "center" }}>
                      {p.nome}
                    </Text>
                  </TouchableOpacity>
                ))}

                <TouchableOpacity
                  style={[
                    styles.btnPrimary,
                    { backgroundColor: tema.btnPrimary, marginTop: 10 },
                  ]}
                  onPress={voltarParaPatio}
                >
                  <Text style={styles.btnText}>✅ Confirmar Retorno</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.btnSecondary,
                    { backgroundColor: tema.btnDanger, marginTop: 5 },
                  ]}
                  onPress={() => setMostrarSubModal(false)}
                >
                  <Text style={styles.btnText}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 15, paddingTop: 50 },
  btnCadastroTopo: {
    padding: 14,
    borderRadius: 12,
    width: "100%",
    marginBottom: 15,
    borderWidth: 1,
  },
  btnText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
  cardCadastro: {
    width: "100%",
    marginBottom: 15,
    borderRadius: 12,
    padding: 16,
  },
  input: { borderRadius: 10, padding: 14, marginBottom: 14, borderWidth: 1 },
  label: { fontSize: 16, fontWeight: "600", marginBottom: 6 },
  btnOpcao: { borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 8 },
  opcaoTitulo: { fontSize: 15, textAlign: "center", fontWeight: "bold" },
  btnSalvar: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  categorias: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  categoriaBtn: { padding: 10, borderWidth: 1, borderRadius: 8 },
  categoriaText: { fontWeight: "bold" },
  motoItem: {
    flexDirection: "column",
    justifyContent: "flex-start",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 6,
    width: "100%",
    borderWidth: 1,
    borderColor: "#797979ff",
    backgroundColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  motoTitulo: { fontWeight: "bold", fontSize: 16 },
  modalFundo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: { width: "90%", borderRadius: 15, padding: 20, maxHeight: "80%" },
  modalTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  btnPrimary: { padding: 12, borderRadius: 10, marginTop: 10 },
  btnDanger: { padding: 12, borderRadius: 10, marginTop: 10 },
  btnSecondary: { padding: 12, borderRadius: 10, marginTop: 10 },
});
