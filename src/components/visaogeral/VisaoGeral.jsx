import { useState, useEffect, useCallback } from "react";
import { Typography, Row, Col, Select, Spin, Alert } from "antd";
import CardUnidade from "./CardUnidade.jsx";
import UnidadeDAO from "../../objetos/dao/UnidadeDAO.mjs";
import ErroApi from "../ErroApi.jsx";

const { Title, Paragraph } = Typography;
const { Option } = Select;

const getId = (unidade) => (typeof unidade?.getId === "function" ? unidade.getId() : unidade?.id);
const getNome = (unidade) => (typeof unidade?.getNome === "function" ? unidade.getNome() : unidade?.nome);

export default function VisaoGeral() { 
  const [selectedUnidadeId, setSelectedUnidadeId] = useState("all");
  const [unidades, setUnidades] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const dao = new UnidadeDAO();
      const dados = await dao.listar();
      setUnidades(dados);
    } catch (error) {
      setErro(error);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  if (carregando) return <Spin description="Carregando unidades..." style={{ display: "block", marginTop: 50 }} />;
  if (erro) return <ErroApi titulo="Erro ao consultar a API" descricao="Não conseguimos buscar as unidades agora. Verifique sua conexão e tente de novo." erro={erro} onRetry={carregar} />;

  const unidadesParaExibir = selectedUnidadeId === "all"
    ? unidades
    : unidades.filter((u) => getId(u) === selectedUnidadeId);

  return (
    <div>
      <div className="glass-panel hero-banner">
        <div className="hero-glow"></div>
        <Row align="middle" justify="space-between">
          <Col xs={24}>
            <Title level={2} className="text-claro" style={{ margin: 0, fontWeight: 800 }}>
              Painel de Inteligência <span style={{ color: "#38BDF8" }}>Multi-tenant</span>
            </Title>
            <Paragraph className="text-muted" style={{ fontSize: "16px", marginTop: "12px", maxWidth: "600px" }}>
              Monitore o desempenho, a saúde da carteira e o funil de vendas de todas as unidades da Distribuidora Vetor em tempo real.
            </Paragraph>
          </Col>
        </Row>
      </div>

      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }} gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Title 
            level={4} 
            className="title-gradient" 
            style={{ fontSize: 22, margin: 0, display: "block" }}
          >
            Desempenho das Unidades
          </Title>
        </Col>
        
        <Col xs={24} md={12} style={{ display: "flex", justifyContent: "flex-end" }}>
          <Select
            size="large"
            style={{ width: 300, maxWidth: "100%" }}
            value={selectedUnidadeId}
            onChange={(value) => setSelectedUnidadeId(value)}
            className="custom-select-dark"
          >
            <Option value="all">Todas as Unidades</Option>
            {unidades.map((unidade) => (
              <Option key={getId(unidade)} value={getId(unidade)}>{getNome(unidade)}</Option>
            ))}
          </Select>
        </Col>
      </Row>

      {/* Grid de Cards - CORRIGIDO AQUI */}
      <Row justify={selectedUnidadeId === "all" ? "start" : "center"} gutter={[24, 24]}>
        {unidadesParaExibir.map((unidade) => (
          <Col 
            xs={24} 
            sm={12} 
            lg={12} 
            xl={6} // Mudei para lg=12 e xl=6
            key={getId(unidade)}
          >
            <CardUnidade unidade={unidade} />
          </Col>
        ))}
      </Row>
    </div>
  );
}