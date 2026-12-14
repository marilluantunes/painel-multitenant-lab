import { useState } from "react";
import { Button, Card, Typography } from "antd";
import { ExclamationCircleOutlined, ReloadOutlined } from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

// tela de erro da api com detalhes tecnicos recolhiveis
export default function ErroApi({ titulo, descricao, erro, onRetry }) {
  const [mostrarDetalhes, setMostrarDetalhes] = useState(false);

  return (
    <Card
      style={{
        maxWidth: 640,
        margin: "48px auto",
        background: "rgba(18, 20, 44, 0.85)",
        border: "1px solid rgba(200, 70, 70, 0.55)",
        borderRadius: 14,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <ExclamationCircleOutlined style={{ fontSize: 28, color: "#ff6e6e" }} />
        <Title level={4} style={{ margin: 0, color: "#f0f5ff" }}>
          {titulo}
        </Title>
      </div>

      <Paragraph style={{ color: "#aab9d2", marginTop: 12 }}>{descricao}</Paragraph>

      {mostrarDetalhes && (
        <div
          style={{
            background: "rgba(10, 12, 30, 0.9)",
            borderRadius: 8,
            padding: "12px 16px",
            marginBottom: 16,
            fontFamily: "monospace",
            fontSize: 13,
          }}
        >
          <Text style={{ color: "#aab9d2", display: "block" }}>detalhes técnicos</Text>
          {erro?.caminho && (
            <Text style={{ color: "#f0c8c8", display: "block" }}>endpoint: GET {erro.caminho}</Text>
          )}
          {erro?.status && (
            <Text style={{ color: "#f0c8c8", display: "block" }}>status: HTTP {erro.status}</Text>
          )}
          <Text style={{ color: "#f0c8c8", display: "block" }}>mensagem: {erro?.message}</Text>
          {erro?.horario && (
            <Text style={{ color: "#f0c8c8", display: "block" }}>horário: {erro.horario}</Text>
          )}
        </div>
      )}

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Button type="primary" icon={<ReloadOutlined />} onClick={onRetry}>
          Tentar novamente
        </Button>
        <Button onClick={() => setMostrarDetalhes((v) => !v)}>
          {mostrarDetalhes ? "Ocultar detalhes" : "Ver detalhes"}
        </Button>
      </div>
    </Card>
  );
}
