/* =====================================================================
   VAGAS DO SITE — @enfmarivonheld
   Este é o ÚNICO arquivo que muda no dia a dia.
   Depois de editar no GitHub, clique em "Commit changes":
   a Vercel atualiza o site sozinha em ~1 minuto.
   ===================================================================== */

/* =========================================================
   ⚙️  CONFIGURAÇÕES — SÓ MEXA AQUI
   ========================================================= */
const CONFIG = {
  whatsapp: "5521990209882",   // seu WhatsApp: DDI + DDD + número, só números
  mensagemCurriculo: "Oi! Vi as vagas no seu site e quero ajuda com meu currículo 🙏",
  diasNoSite: 30,   // vagas mais antigas que isso somem do site sozinhas

  // 🛒 PRODUTOS — troque preço (só número) e link da Kiwify
  produtos: {
    primeiro: { nome:"Meu Primeiro Currículo", preco:47.90, link:"https://pay.kiwify.com.br/UUEryQV" },
    impacto:  { nome:"Currículo de Impacto",   preco:197.90, link:"https://pay.kiwify.com.br/sCqALdS" },
  },
};

/* =========================================================
   📋  VAGAS — copie um bloco { ... }, cole e edite.
   tipo:    a área da vaga (é o que aparece no menu do mapa e nas abas):
              "Estágio Enfermagem"  → Estágio de Enfermagem
              "Estágio Técnico"     → Estágio – Técnico de Enfermagem
              "Técnico"             → Técnico de Enfermagem (inclui auxiliar,
                                      instrumentador, CME, cuidador, socorrista)
              "Enfermeiro"          → Enfermeiro
              "Premium"             → vagas fora da assistência (corporativas,
                                      qualidade, pesquisa, auditoria, remotas...)
   modelo:  (opcional) "Presencial", "Híbrido" ou "Remoto"
   uf:      sigla do estado (MS, SP, PE...) ou "REMOTO"
   postado: data e hora em que você postou → "AAAA-MM-DD HH:MM"
            (é isso que faz o contador e o selo 🔥 das 24h funcionarem)
   ========================================================= */
const VAGAS = [
  // Lista vazia desde 07/12/2026: as vagas do site vêm da busca automática
  // (planilha "Vagas Enfermagem - site", preenchida pelo buscar_vagas_enfermagem.py).
  // Se quiser colocar uma vaga à mão, ela ainda funciona: copie o modelo acima e cole aqui.
];
