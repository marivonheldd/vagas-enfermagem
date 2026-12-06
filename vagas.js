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
  { cargo:"Estágio em Enfermagem – Ambulatório Especializado", empresa:"Santa Casa BH", cidade:"Belo Horizonte", uf:"MG", tipo:"Estágio Enfermagem", postado:"2026-11-11 08:00", link:"https://santacasabh.gupy.io/job/eyJqb2JJZCI6MTI4NDcxODgsInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=linkedin" },
  { cargo:"Estágio em Enfermagem – Ambulatório de Oncologia", empresa:"Grupo Orizonti", cidade:"Belo Horizonte", uf:"MG", tipo:"Estágio Enfermagem", postado:"2026-11-11 08:00", link:"https://grupoorizonti.gupy.io/job/eyJqb2JJZCI6MTI4NjQ4NDIsInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=share_link" },
  { cargo:"Estágio em Enfermagem – CME", empresa:"Hospital Urológica", cidade:"Belo Horizonte", uf:"MG", tipo:"Estágio Enfermagem", postado:"2026-11-13 21:00", link:"https://www.linkedin.com/jobs/view/4491036090/" },
  { cargo:"Estágio em Enfermagem – Hospital São Carlos", empresa:"Rede D'Or", cidade:"Fortaleza", uf:"CE", tipo:"Estágio Enfermagem", postado:"2026-11-13 21:00", link:"https://www.linkedin.com/jobs/view/4435120854/" },
  { cargo:"Estágio em Enfermagem – Banco de Talentos", empresa:"Rede D'Or", cidade:"Recife", uf:"PE", tipo:"Estágio Enfermagem", postado:"2026-11-13 21:00", link:"https://www.linkedin.com/jobs/view/4455960615/" },
  { cargo:"Estágio em Gestão da Qualidade (hospital)", empresa:"Hospital Santa Helena", cidade:"Goiânia", uf:"GO", tipo:"Estágio Enfermagem", postado:"2026-11-16 08:00", link:"https://www.jobbol.com.br/vaga/163629-estagiario-na-area-de-gestao-da-qualidade?cidade=5418&utm_source=LinkedIn&utm_medium=organic&utm_campaign=LinkedIn&src=LinkedIn_JobSource" },
  { cargo:"Enfermeiro(a) Validador(a) Clínico(a) – PJ", empresa:"OM30", cidade:"100% remoto", uf:"REMOTO", tipo:"Enfermeiro", postado:"2026-11-16 21:10", link:"https://atracaodetalentos.totvs.app/om30/227/enfermeiro-a-validador-a-clinico-a?applicationSource=0" },
  { cargo:"Enfermeiro(a) Analista de Implantação Hospitalar – PJ (híbrido)", empresa:"OM30", cidade:"São Paulo", uf:"SP", tipo:"Enfermeiro", postado:"2026-11-16 21:10", link:"https://atracaodetalentos.totvs.app/om30/226/enfermeiro-a-analista-de-implantacao-hospitalar?applicationSource=0" },
  { cargo:"Enfermeiro(a) da Qualidade – Atenção Primária", empresa:"Fundação do ABC", cidade:"São Paulo", uf:"SP", tipo:"Enfermeiro", postado:"2026-11-16 21:10", link:"https://www.reachr.com.br/vaga/fundacao-abc/enfermeira-o/35999/sao-paulo/sp/presencial" },
  { cargo:"Enfermeiro(a) de Internação", empresa:"Hospital Santa Helena", cidade:"Goiânia", uf:"GO", tipo:"Enfermeiro", postado:"2026-11-16 08:00", link:"https://www.jobbol.com.br/vaga/163631-enfermeiro-de-internacao?cidade=5418&utm_source=LinkedIn&utm_medium=organic&utm_campaign=LinkedIn&src=LinkedIn_JobSource" },
  { cargo:"Enfermeiro(a) Auditor(a)", empresa:"Hospital Santa Helena", cidade:"Goiânia", uf:"GO", tipo:"Enfermeiro", postado:"2026-11-16 08:00", link:"https://www.jobbol.com.br/vaga/163635-enfermeiro-auditor?cidade=5418&utm_source=LinkedIn&utm_medium=organic&utm_campaign=LinkedIn&src=LinkedIn_JobSource" },
  { cargo:"Técnico(a) de Enfermagem de Internação", empresa:"Hospital Santa Helena", cidade:"Goiânia", uf:"GO", tipo:"Técnico", postado:"2026-11-16 08:00", link:"https://www.jobbol.com.br/vaga/163640-tecnico-de-enfermagem-de-internacao?cidade=5418&utm_source=LinkedIn&utm_medium=organic&utm_campaign=LinkedIn&src=LinkedIn_JobSource" },
  { cargo:"Enfermeiro(a) – Unidade de Internação", empresa:"Hospital São Lucas", cidade:"Ribeirão Preto", uf:"SP", tipo:"Enfermeiro", postado:"2026-11-16 08:00", link:"https://saolucashospital.gupy.io/job/eyJqb2JJZCI6MTI4ODI3NjUsInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=linkedin" },
  { cargo:"Enfermeiro(a) Supervisor(a) Administrativo(a)", empresa:"BSL Saúde (Brazil Senior Living)", cidade:"São Paulo", uf:"SP", tipo:"Enfermeiro", postado:"2026-11-16 21:10", link:"https://brazilseniorliving.pandape.infojobs.com.br/Detail/3934639?ov=6&xtor=AL-366332662&utm_source=linkedin&utm_medium=referral&utm_campaign=feed&utm_term=organic&utm_content=ats" },
  { cargo:"Enfermeiro(a) do Trabalho", empresa:"HealthBit", cidade:"São Paulo", uf:"SP", tipo:"Enfermeiro", postado:"2026-11-16 21:10", link:"https://jobs.quickin.io/healthbit/jobs/6afb5f263909ff0013d40252?src=LinkedIn%20Limited%20Listings" },
  { cargo:"Técnico(a) de Enfermagem – Terapia Infusional", empresa:"Unimed Juiz de Fora", cidade:"Juiz de Fora", uf:"MG", tipo:"Técnico", postado:"2026-11-16 08:00", link:"https://unimedjf.gupy.io/job/eyJqb2JJZCI6MTI4OTg5MDAsInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=linkedin" },
  { cargo:"Técnico(a) em Enfermagem do Trabalho", empresa:"BEECORP – Bem Estar Corporativo", cidade:"Patos de Minas", uf:"MG", tipo:"Técnico", postado:"2026-11-16 14:10", link:"https://www.linkedin.com/jobs/view/4490112107/" },
  { cargo:"Técnico(a) de Enfermagem – Ala 100 (19h às 7h)", empresa:"Santa Casa de Ponta Grossa", cidade:"Ponta Grossa", uf:"PR", tipo:"Técnico", postado:"2026-11-16 09:10", link:"https://www.linkedin.com/jobs/view/4490609457/" },
  { cargo:"Enfermeiro(a) de Qualidade", empresa:"Alice", cidade:"100% remoto", uf:"REMOTO", tipo:"Enfermeiro", postado:"2026-11-17 18:54", link:"https://alice.inhire.app/vagas/2cf208be-3683-4706-890c-759775136f8c/enfermagem-or-enfermeirao-de-qualidade?source=linkedin" },
  { cargo:"Especialista em Faturamento Hospitalar SUS – PJ", empresa:"OM30", cidade:"100% remoto", uf:"REMOTO", tipo:"Enfermeiro", postado:"2026-11-17 18:54", link:"https://atracaodetalentos.totvs.app/om30/224/especialista-em-faturamento-hospitalar-sus?applicationSource=0" },
  { cargo:"Analista de Suporte e Treinamento Jr – Segurança do Paciente (Enfermagem)", empresa:"Epimed Solutions", cidade:"Rio de Janeiro", uf:"RJ", tipo:"Enfermeiro", postado:"2026-11-17 18:54", link:"https://www.vagas.com.br/vagas/v2840132/analista-de-suporte-e-treinamento-junior-seguranca-do-paciente-enfermagem" },
  { cargo:"Enfermeiro(a) Analista de Tecnologia em Saúde", empresa:"Lemobs", cidade:"Rio de Janeiro", uf:"RJ", tipo:"Enfermeiro", postado:"2026-11-17 18:54", link:"https://lemobs.vagas.solides.com.br/vaga/922644?origem=linkedin" },
  { cargo:"Enfermeiro(a) de Teleatendimento", empresa:"TopMed Saúde Digital", cidade:"São José", uf:"SC", tipo:"Enfermeiro", postado:"2026-11-17 18:54", link:"https://jobs.quickin.io/topmed/jobs/6aecb909c87f100013194d6e?src=LinkedIn+Limited+Listings" },
  { cargo:"Supervisor(a) Assistencial", empresa:"Oncoclínicas&Co", cidade:"Londrina", uf:"PR", tipo:"Enfermeiro", postado:"2026-11-12 19:00", link:"https://www.linkedin.com/jobs/view/4488567667/" },
  { cargo:"Enfermeiro(a) – Clínica Médica", empresa:"Hospital Adventista de Manaus", cidade:"Manaus", uf:"AM", tipo:"Enfermeiro", postado:"2026-11-06 08:00", link:"https://hospitaladventistademanaus.gupy.io/job/eyJqb2JJZCI6MTI4MTU0NzksInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=linkedin" },
  { cargo:"Enfermeiro(a) de Núcleo", empresa:"Grupo Opalus", cidade:"Brasília", uf:"DF", tipo:"Enfermeiro", postado:"2026-11-17 19:04", link:"https://jobs.quickin.io/saudeopalus/jobs/6aecabdb474390001323d998?src=LinkedIn+Limited+Listings" },
  { cargo:"Enfermeiro(a) – Emergência Adulto", empresa:"Rede D'Or", cidade:"Brasília", uf:"DF", tipo:"Enfermeiro", postado:"2026-11-17 19:04", link:"https://rededor.gupy.io/jobs/12279911?jobBoardSource=linkedin" },
  { cargo:"Enfermeiro(a) – Centro Cirúrgico", empresa:"Rede D'Or", cidade:"Brasília", uf:"DF", tipo:"Enfermeiro", postado:"2026-11-17 19:04", link:"https://rededor.gupy.io/jobs/12422912?jobBoardSource=linkedin" },
  { cargo:"Técnico(a) de Enfermagem – Internação", empresa:"The One Hospital", cidade:"Brasília", uf:"DF", tipo:"Técnico", postado:"2026-11-17 19:04", link:"https://jobs.recrutei.com.br/the-one-hospital/vacancy/165760-tecnico-de-enfermagem-internacao?utm_source=linkedin-jobboard" },
  { cargo:"Técnico(a) de Enfermagem – Saúde Clara", empresa:"Grupo FAPES", cidade:"Brasília", uf:"DF", tipo:"Técnico", postado:"2026-11-17 19:04", link:"https://grupofapes.vagas.solides.com.br/vaga/944546?origem=linkedin" },
  { cargo:"Enfermeiro(a) Supervisor(a) de CME", empresa:"Bioxxi", cidade:"João Pessoa", uf:"PB", tipo:"Enfermeiro", postado:"2026-11-17 19:04", link:"https://bioxxi.inhire.app/operacionais/vagas/fe72d367-d31e-491c-a7d9-d58764bd28d0/joao-pessoapb-supervisor-a-de-cme?source=linkedin" },
  { cargo:"Nursing Informatics Specialist – freelancer (em inglês)", empresa:"Alignerr", cidade:"100% remoto", uf:"REMOTO", tipo:"Enfermeiro", postado:"2026-11-17 19:04", link:"https://www.alignerr.com/jobs/44d401c8-1ecf-4cee-b43b-ae7bd0de2e06?referral-source=linkedin-job" },
  // 💎 PREMIUM — 19/11
  { cargo:"Analista de Saúde Interno Jr – Programa de Suporte ao Paciente", empresa:"Humânia (Viveo)", cidade:"São Paulo", uf:"SP", tipo:"Premium", postado:"2026-11-19 18:35", link:"https://humania.gupy.io/job/eyJqb2JJZCI6MTI0NzAyMzksInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=linkedin" },
  { cargo:"Analista Administrativo – Contratos e Prestadores (Saúde)", empresa:"Carinho Holding", cidade:"Jacareí", uf:"SP", tipo:"Premium", modelo:"Presencial", postado:"2026-11-19 18:35", link:"https://coe.vagas.solides.com.br/vaga/955254?origem=linkedin" },
  { cargo:"Analista de Processos – Acreditação Hospitalar (ONA)", empresa:"Fundação José Silveira", cidade:"Salvador", uf:"BA", tipo:"Premium", postado:"2026-11-19 18:35", link:"https://fundacaojosesilveira.gupy.io/job/eyJqb2JJZCI6MTE5ODYyMDQsInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=linkedin" },
  { cargo:"Analista de Práticas Assistenciais Pl – Centro de Ensino e Pesquisa", empresa:"Einstein Hospital Israelita", cidade:"São Paulo", uf:"SP", tipo:"Premium", postado:"2026-11-19 18:35", link:"https://career8.successfactors.com/career?career_ns=job_listing&company=C0001240283P&navBarLevel=JOB_SEARCH&rcm_site_locale=pt_BR&career_job_req_id=1319001" },
  { cargo:"Analista de Qualidade", empresa:"CaptaMed", cidade:"Belo Horizonte", uf:"MG", tipo:"Premium", postado:"2026-11-19 18:35", link:"https://captamed.gupy.io/job/eyJqb2JJZCI6MTI5MTY3ODIsInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=linkedin" },
  { cargo:"Analista de Central de Autorização", empresa:"Hospital Adventista de Manaus", cidade:"Manaus", uf:"AM", tipo:"Premium", postado:"2026-11-19 18:35", link:"https://hospitaladventistademanaus.gupy.io/job/eyJqb2JJZCI6MTI4ODA3NjUsInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=linkedin" },
  { cargo:"Analista de Pesquisa Clínica Pl – IDOR Bahia", empresa:"IDOR – Instituto D'Or", cidade:"Salvador", uf:"BA", tipo:"Premium", postado:"2026-11-19 18:35", link:"https://idor.gupy.io/job/eyJqb2JJZCI6MTI5MjE0MTMsInNvdXJjZSI6ImxpbmtlZGluIn0=?jobBoardSource=linkedin" },
  { cargo:"Analista de OPME Jr", empresa:"Hospital SOS Cárdio", cidade:"Florianópolis", uf:"SC", tipo:"Premium", modelo:"Presencial", postado:"2026-11-19 18:35", link:"https://rhdash.pandape.infojobs.com.br/Detail/3948840?ov=6&xtor=AL-366332662&utm_source=linkedin&utm_medium=referral&utm_campaign=feed&utm_term=organic&utm_content=ats" },
  { cargo:"Especialista de Desenvolvimento de Mercado", empresa:"Real Hospital Português", cidade:"Recife", uf:"PE", tipo:"Premium", modelo:"Presencial", postado:"2026-11-19 18:35", link:"https://rhp.jobs.recrut.ai/job/HSH6HL?utm_source=linkedin&utm_medium=job_board" },
  { cargo:"Analista de Saúde II – Enfermagem (20h/semana)", empresa:"HealthBit", cidade:"Campinas", uf:"SP", tipo:"Premium", modelo:"Híbrido", postado:"2026-11-19 18:35", link:"https://jobs.quickin.io/healthbit/jobs/6afdb702c0caeb0013deae73?src=LinkedIn+Limited+Listings" },
  { cargo:"Enfermeiro(a) Administrativo(a) Jr", empresa:"Acrisure", cidade:"Rio de Janeiro", uf:"RJ", tipo:"Enfermeiro", modelo:"Híbrido", postado:"2026-12-01 18:38", link:"https://acrisure.gupy.io/jobs/12769971" },
  { cargo:"Enfermeiro(a) de Educação Continuada", empresa:"Rede D'Or", cidade:"São Paulo", uf:"SP", tipo:"Enfermeiro", modelo:"Presencial", postado:"2026-12-01 18:38", link:"https://rededor.gupy.io/jobs/12799190" },
  { cargo:"Enfermeiro(a) Auditor(a) de Insumos Estratégicos", empresa:"FP Serviços", cidade:"São Paulo", uf:"SP", tipo:"Enfermeiro", modelo:"Presencial", postado:"2026-12-01 18:38", link:"https://fp.gupy.io/jobs/12688162" },
  { cargo:"Enfermeiro(a) de Autorização Técnica em Saúde (temporário)", empresa:"FP Serviços", cidade:"São Paulo", uf:"SP", tipo:"Enfermeiro", modelo:"Presencial", postado:"2026-12-01 18:38", link:"https://fp.gupy.io/jobs/12669949" },
  { cargo:"Analista de Auditoria e Faturamento (Enfermeiro)", empresa:"CaptaMed", cidade:"Santos", uf:"SP", tipo:"Enfermeiro", modelo:"Presencial", postado:"2026-12-01 18:38", link:"https://captamed.gupy.io/jobs/12706007" },
  { cargo:"Enfermeiro(a) de Pesquisa Clínica (Icesp)", empresa:"Fundação Faculdade de Medicina", cidade:"São Paulo", uf:"SP", tipo:"Enfermeiro", postado:"2026-12-01 18:38", link:"https://br.linkedin.com/jobs/view/4490830912" },
  { cargo:"Enfermeiro(a) Auditor(a) – OPME (Santa Isabel)", empresa:"Rede D'Or", cidade:"São Paulo", uf:"SP", tipo:"Enfermeiro", postado:"2026-12-01 18:38", link:"https://br.linkedin.com/jobs/view/4474769507" },
];
