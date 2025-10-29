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
} from "react-native";
import { ThemeContext } from "../../src/context/ThemeContext";
import MapaPatio from "../../components/MapaPatio";

const modelosDisponiveis = [
  { nome: "Mottu Sport" },
  { nome: "Mottu E" },
  { nome: "Mottu Pop" },
];
const categoriasDisponiveis = ["aluguel", "aquisição", "mecânica"];

function gerarCodigoAleatorio() {
  return "MOTO-" + Math.floor(Math.random() * 1000000);
}

export default function Motos() {
  const { temaEscuro } = useContext(ThemeContext);

  const [motos, setMotos] = useState([]);
  const [patios, setPatios] = useState([]);
  const [mostrarCadastro, setMostrarCadastro] = useState(false);
  const [mostrarMapa, setMostrarMapa] = useState(false);
  const [motoSelecionada, setMotoSelecionada] = useState(null);

  const [placa, setPlaca] = useState("");
  const [chassi, setChassi] = useState("");
  const [modelo, setModelo] = useState("");
  const [categoria, setCategoria] = useState("");
  const [codigo, setCodigo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [patioSelecionado, setPatioSelecionado] = useState(null);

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

  useEffect(() => {
    setPatios([
      { id: 1, nome: "Pátio Central" },
      { id: 2, nome: "Pátio Zona Leste" },
    ]);
  }, []);

  const registrar = () => {
    if (!modelo || !categoria || !patioSelecionado) {
      Alert.alert("Campos obrigatórios", "Modelo, Categoria e Pátio são obrigatórios.");
      return;
    }

    const codigoFinal = codigo || gerarCodigoAleatorio();
    const pos = { x: Math.random() * 90, y: Math.random() * 90 };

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
    Alert.alert("✅ Sucesso", "Moto cadastrada no pátio!");
    setPlaca("");
    setChassi("");
    setModelo("");
    setCategoria("");
    setCodigo("");
    setDescricao("");
    setPatioSelecionado(null);
    setMostrarCadastro(false);
  };

  const localizarMoto = (moto) => {
    setMotoSelecionada(moto);
    setMostrarMapa(true);
  };

  return (
    <View style={[styles.container, { backgroundColor: tema.fundo }]}>
      <TouchableOpacity
        style={[styles.btnCadastroTopo, { backgroundColor: tema.btnPrimary, borderColor: tema.border }]}
        onPress={() => setMostrarCadastro(!mostrarCadastro)}
      >
        <Text style={styles.btnText}>{mostrarCadastro ? "✖️ Cancelar Cadastro" : "➕ Cadastrar Nova Moto"}</Text>
      </TouchableOpacity>

      {mostrarCadastro && (
        <ScrollView style={[styles.cardCadastro, { backgroundColor: tema.card }]}>
          <Text style={[styles.titulo, { color: tema.btnPrimary }]}>📋 Cadastrar Nova Moto</Text>

          <TextInput
            style={[styles.input, { borderColor: tema.border, color: tema.texto }]}
            placeholder="Placa"
            placeholderTextColor={tema.secundario}
            value={placa}
            onChangeText={setPlaca}
          />
          <TextInput
            style={[styles.input, { borderColor: tema.border, color: tema.texto }]}
            placeholder="Chassi"
            placeholderTextColor={tema.secundario}
            value={chassi}
            onChangeText={setChassi}
          />
          <TextInput
            style={[styles.input, { borderColor: tema.border, color: tema.texto }]}
            placeholder="Código (opcional)"
            placeholderTextColor={tema.secundario}
            value={codigo}
            onChangeText={setCodigo}
          />

          <Text style={[styles.label, { color: tema.btnPrimary }]}>Modelo</Text>
          {modelosDisponiveis.map((m) => (
            <TouchableOpacity
              key={m.nome}
              style={[styles.btnOpcao, { borderColor: modelo === m.nome ? tema.btnPrimary : tema.secundario }]}
              onPress={() => setModelo(m.nome)}
            >
              <Text style={[styles.opcaoTitulo, { color: tema.texto }]}>{m.nome}</Text>
            </TouchableOpacity>
          ))}

          <Text style={[styles.label, { color: tema.btnPrimary }]}>Categoria</Text>
          <View style={styles.categorias}>
            {categoriasDisponiveis.map((tipo) => (
              <TouchableOpacity
                key={tipo}
                style={[styles.categoriaBtn, { borderColor: categoria === tipo ? tema.btnPrimary : tema.secundario }]}
                onPress={() => setCategoria(tipo)}
              >
                <Text style={[styles.categoriaText, { color: tema.texto }]}>{tipo.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.label, { color: tema.btnPrimary }]}>Pátio</Text>
          <View style={styles.categorias}>
            {patios.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={[styles.categoriaBtn, { borderColor: patioSelecionado?.id === p.id ? tema.btnPrimary : tema.secundario }]}
                onPress={() => setPatioSelecionado(p)}
              >
                <Text style={[styles.categoriaText, { color: tema.texto }]}>{p.nome}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.label, { color: tema.btnPrimary }]}>Descrição</Text>
          <TextInput
            style={[styles.input, { minHeight: 60, borderColor: tema.btnPrimary, color: tema.texto }]}
            placeholder="Descrição (opcional)"
            placeholderTextColor={tema.secundario}
            value={descricao}
            onChangeText={setDescricao}
            multiline
          />

          <TouchableOpacity style={[styles.btnSalvar, { backgroundColor: tema.btnPrimary }]} onPress={registrar}>
            <Text style={styles.btnText}>📍 Registrar</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      <FlatList
        data={motos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={[styles.motoItem, { backgroundColor: tema.card }]}>
            <Text style={[styles.motoTitulo, { color: tema.texto }]}>{item.codigo} - {item.modelo}</Text>
            <TouchableOpacity style={[styles.btnLocalizar, { backgroundColor: tema.btnPrimary }]} onPress={() => localizarMoto(item)}>
              <Text style={styles.btnText}>📍 Localizar</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Modal do mapa */}
      <Modal visible={mostrarMapa} animationType="fade" transparent>
        <View style={styles.modalFundo}>
          <View style={styles.modalBox}>
            <MapaPatio motos={motos} motoDestacada={motoSelecionada} onFechar={() => setMostrarMapa(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, alignItems: "center", paddingTop: 50 },
  btnCadastroTopo: { padding: 14, borderRadius: 12, width: "100%", maxWidth: 600, marginBottom: 15, borderWidth: 1 },
  btnText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
  cardCadastro: { width: "100%", maxWidth: 600, marginBottom: 15, borderRadius: 12, padding: 16 },
  input: { borderRadius: 10, padding: 14, marginBottom: 14, borderWidth: 1 },
  label: { fontSize: 16, fontWeight: "600", marginBottom: 6 },
  btnOpcao: { borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 8 },
  opcaoTitulo: { fontSize: 15, textAlign: "center", fontWeight: "bold" },
  btnSalvar: { padding: 16, borderRadius: 10, marginBottom: 10, alignItems: "center" },
  categorias: { flexDirection: "row", gap: 10, marginBottom: 16, flexWrap: "wrap" },
  categoriaBtn: { padding: 10, borderWidth: 1, borderRadius: 10 },
  categoriaText: { fontWeight: "bold" },
  motoItem: { flexDirection: "row", justifyContent: "space-between", padding: 12, borderRadius: 12, marginBottom: 10, borderLeftWidth: 5 },
  motoTitulo: { fontWeight: "bold", fontSize: 15 },
  btnLocalizar: { padding: 8, borderRadius: 10 },
  modalFundo: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalBox: { borderRadius: 16, padding: 20, width: "90%", maxWidth: 400, maxHeight: "80%" },
  titulo: { fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 16 },
});
