import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal, StyleSheet } from "react-native";

export default function MapaPatio({ motos, motoDestacada, onFechar }) {
  const [motoInfo, setMotoInfo] = useState(null);
  const [localUsuario, setLocalUsuario] = useState({ x: 50, y: 90 }); // posição inicial

  // Simula o movimento/leitura do GPS (central)
  useEffect(() => {
    const intervalo = setInterval(() => {
      setLocalUsuario({
        x: 45 + Math.random() * 10, // leve variação no X
        y: 85 + Math.random() * 5, // leve variação no Y
      });
    }, 5000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📍 Pátio de Motos</Text>

      <View style={styles.patio}>
        {/* Ícone da localização do usuário */}
        <View
          style={[
            styles.localUsuario,
            { left: `${localUsuario.x}%`, top: `${localUsuario.y}%` },
          ]}
        >
          <View style={styles.pulsar} />
        </View>

        {/* Ícones das motos */}
        {motos.map((moto) => {
          const destacada = moto.id === motoDestacada?.id;
          return (
            <TouchableOpacity
              key={moto.id}
              style={[
                styles.moto,
                {
                  left: `${moto.localizacao.x}%`,
                  top: `${moto.localizacao.y}%`,
                  backgroundColor: destacada ? "#22c55e" : "#3b82f6",
                },
              ]}
              onPress={() => setMotoInfo(moto)}
            >
              <Text style={{ color: "#fff", fontSize: 12 }}>🏍️</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.btnFechar} onPress={onFechar}>
        <Text style={styles.btnFecharText}>❌ Fechar</Text>
      </TouchableOpacity>

      {/* Modal de informações da moto */}
      <Modal visible={!!motoInfo} transparent animationType="fade">
        <View style={styles.modalFundo}>
          <View style={styles.modalBox}>
            <Text style={styles.infoTitulo}>Informações da Moto</Text>
            <Text style={styles.infoText}>Código: {motoInfo?.codigo}</Text>
            <Text style={styles.infoText}>Modelo: {motoInfo?.modelo}</Text>
            <Text style={styles.infoText}>Categoria: {motoInfo?.categoria}</Text>
            <Text style={styles.infoText}>Pátio: {motoInfo?.patio?.nome}</Text>
            <Text style={styles.infoText}>Placa: {motoInfo?.placa || "—"}</Text>

            <TouchableOpacity
              style={styles.btnFecharInfo}
              onPress={() => setMotoInfo(null)}
            >
              <Text style={{ color: "#fff" }}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
  titulo: { color: "#fff", fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  patio: {
    width: 320,
    height: 250,
    backgroundColor: "#2d3748",
    borderWidth: 2,
    borderColor: "#3b82f6",
    borderRadius: 16,
    position: "relative",
    overflow: "hidden",
  },
  moto: {
    position: "absolute",
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  localUsuario: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#ff0707ff",
    justifyContent: "center",
    alignItems: "center",
  },
  pulsar: {
    position: "absolute",
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(59,130,246,0.3)",
    transform: [{ scale: 1 }],
    opacity: 0.8,
  },
  btnFechar: {
    backgroundColor: "#ef4444",
    padding: 10,
    marginTop: 12,
    borderRadius: 10,
  },
  btnFecharText: { color: "#fff", fontWeight: "bold" },
  modalFundo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#1f2937",
    padding: 20,
    borderRadius: 12,
    width: 300,
  },
  infoTitulo: {
    color: "#3b82f6",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 8,
  },
  infoText: { color: "#fff", fontSize: 15, marginBottom: 4 },
  btnFecharInfo: {
    backgroundColor: "#3b82f6",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
});
