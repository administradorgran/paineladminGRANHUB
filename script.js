/* =========================================
   GRANHUB ADMIN | SCRIPT COMPLETO
   Login + funcionários + fotos + painel + logs
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* =========================================
     CONFIGURAÇÕES
  ========================================= */

  const APPS_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycby-LwLHnu__CLVHfR8kYaJQ3-6R7NaRKfRksMu-28yLNRtItLKT1wnFCAtZZqoULSIdsQ/exec";

  const PLANILHA_URL =
    "1VeFze1-N99C0Ay0DG5VGeJZe5nhIZVjiHszlvYMY360";

  const GRANHUB_SITE_URL = "https://SEU-SITE-GRANHUB-AQUI.com";
  const PORTFOLIO_MANAGE_URL = "https://SUA-PAGINA-GERENCIAR-PORTFOLIO-AQUI.com";

  const DELETE_PASSWORD = "GRANHUB";

  const DEFAULT_USER_PHOTO = "img/funcionarios/default.png";

  const ADMIN_STORAGE_KEY = "granhub_admin_logged_user";
  const LOGS_STORAGE_KEY = "granhub_admin_access_logs";

  const MAX_LOCAL_LOGS = 200;

  const ADMIN_USERS = [
    {
      email: "diego@granhub.com",
      nome: "Diego Francisco",
      cargo: "PROGRAMADOR",
      foto: "diegodev.png"
    },
    {
      email: "denis@granhub.com",
      nome: "Denis Luiz",
      cargo: "ENGENHEIRO CIVIL / SEG. DO TRABALHO",
      foto: "eng denis luiz.jpg"
    },
        {
      email: "gransafety@granhub.com",
      nome: "Gransafety",
      cargo: "CÉO",
      foto: "foto perfil gransafety.jpg"
    },
            {
      email: "max@granhub.com",
      nome: "Max Medeiros",
      cargo: "ARQUITETO",
      foto: "arq max phelip.jpg"
    },
    {
      email: "maxDESATIVADO@granhub.com",
      nome: "Max Medeiros",
      cargo: "ARQUITETO",
      foto: "arq max phelip.jpg"
    }
  ];

  /* =========================================
     ELEMENTOS
  ========================================= */

  const adminLoginScreen = document.getElementById("adminLoginScreen");
  const adminLoginCard = document.getElementById("adminLoginCard");
  const adminLoginForm = document.getElementById("adminLoginForm");
  const adminEmailInput = document.getElementById("adminEmailInput");

  const adminApp = document.getElementById("adminApp");
  const adminLoader = document.getElementById("adminLoader");

  const loggedUserName = document.getElementById("loggedUserName");
  const loggedUserRole = document.getElementById("loggedUserRole");
  const loggedUserPhoto = document.getElementById("loggedUserPhoto");
  const logoutAdminBtn = document.getElementById("logoutAdminBtn");

  const toastContainer = document.getElementById("toastContainer");

  const openSheetBtn = document.getElementById("openSheetBtn");
  const openSheetBtnQuick = document.getElementById("openSheetBtnQuick");
  const openSiteBtn = document.getElementById("openSiteBtn");
  const openSiteBtnQuick = document.getElementById("openSiteBtnQuick");
  const refreshDataBtn = document.getElementById("refreshDataBtn");

  const sidebarLinks = document.querySelectorAll(".sidebar-link");
  const tabSections = document.querySelectorAll(".tab-section");
  const quickTabButtons = document.querySelectorAll("[data-go-tab]");

  const portfolioManagePageBtn = document.getElementById("portfolioManagePageBtn");
  const portfolioManageQuickBtn = document.getElementById("portfolioManageQuickBtn");
  const portfolioManagePageBtnInside = document.getElementById("portfolioManagePageBtnInside");

  const refreshLogsBtn = document.getElementById("refreshLogsBtn");
  const logsTableBody = document.getElementById("logsTableBody");

  const statTotalClientes = document.getElementById("statTotalClientes");
  const statTokensAtivos = document.getElementById("statTokensAtivos");
  const statTotalServicos = document.getElementById("statTotalServicos");
  const statUltimaLeitura = document.getElementById("statUltimaLeitura");

  const summaryAtivos = document.getElementById("summaryAtivos");
  const summaryInativos = document.getElementById("summaryInativos");
  const summaryEngenharia = document.getElementById("summaryEngenharia");
  const summarySeguranca = document.getElementById("summarySeguranca");
  const summaryArquitetura = document.getElementById("summaryArquitetura");

  const formNovoCliente = document.getElementById("formNovoCliente");
  const empresaNovo = document.getElementById("empresaNovo");
  const tokenNovo = document.getElementById("tokenNovo");
  const gerarTokenBtn = document.getElementById("gerarTokenBtn");
  const responsavelNovo = document.getElementById("responsavelNovo");
  const telefoneNovo = document.getElementById("telefoneNovo");
  const emailNovo = document.getElementById("emailNovo");
  const cidadeNovo = document.getElementById("cidadeNovo");
  const statusNovo = document.getElementById("statusNovo");
  const especialidadeInicial = document.getElementById("especialidadeInicial");
  const observacoesNovo = document.getElementById("observacoesNovo");

  const formNovoServico = document.getElementById("formNovoServico");
  const tokenServico = document.getElementById("tokenServico");
  const areaServico = document.getElementById("areaServico");
  const tituloServico = document.getElementById("tituloServico");
  const statusServico = document.getElementById("statusServico");
  const descricaoServico = document.getElementById("descricaoServico");
  const linkVisualizarServico = document.getElementById("linkVisualizarServico");
  const linkBaixarServico = document.getElementById("linkBaixarServico");
  const tituloDocumentoServico = document.getElementById("tituloDocumentoServico");
  const tipoDocumentoServico = document.getElementById("tipoDocumentoServico");
  const linkDocumentoServico = document.getElementById("linkDocumentoServico");
  const notificacaoServico = document.getElementById("notificacaoServico");

  const formEditarCliente = document.getElementById("formEditarCliente");
  const clienteEditarSelect = document.getElementById("clienteEditarSelect");
  const empresaEditar = document.getElementById("empresaEditar");
  const tokenEditar = document.getElementById("tokenEditar");
  const responsavelEditar = document.getElementById("responsavelEditar");
  const telefoneEditar = document.getElementById("telefoneEditar");
  const emailEditar = document.getElementById("emailEditar");
  const cidadeEditar = document.getElementById("cidadeEditar");
  const statusEditar = document.getElementById("statusEditar");
  const ultimaAtualizacaoEditar = document.getElementById("ultimaAtualizacaoEditar");
  const dataCriacaoEditar = document.getElementById("dataCriacaoEditar");
  const observacoesEditar = document.getElementById("observacoesEditar");

  const formExcluirCliente = document.getElementById("formExcluirCliente");
  const clienteExcluirSelect = document.getElementById("clienteExcluirSelect");
  const deletePasswordInput = document.getElementById("deletePasswordInput");
  const deleteConfirmInput = document.getElementById("deleteConfirmInput");
  const deletePreview = document.getElementById("deletePreview");

  const buscarClienteInput = document.getElementById("buscarClienteInput");
  const buscarServicoInput = document.getElementById("buscarServicoInput");
  const clientesTableBody = document.getElementById("clientesTableBody");
  const servicosTableBody = document.getElementById("servicosTableBody");

  /* =========================================
     ESTADO
  ========================================= */

  let currentAdminUser = null;

  let adminData = {
    clientes: [],
    servicos: [],
    logs: []
  };

  const demoData = {
    clientes: [
      {
        id: "1",
        empresa: "Gransafety",
        token: "GRAN-CLIENTE-001",
        responsavel: "Diego Francisco Silva de Freitas",
        telefone: "(84) 99999-0001",
        email: "cliente@gransafety.com",
        cidade: "Assú/RN",
        status: "ativo",
        criadoEm: "20/04/2026",
        ultimaAtualizacao: "20/04/2026",
        observacoes: "Cliente principal do portal.",
        especialidadeInicial: "engenharia"
      },
      {
        id: "2",
        empresa: "Empresa Exemplo",
        token: "ARQ-2026-CLIENTE",
        responsavel: "Maria da Silva",
        telefone: "(84) 98888-2233",
        email: "maria@empresaexemplo.com",
        cidade: "Mossoró/RN",
        status: "ativo",
        criadoEm: "19/04/2026",
        ultimaAtualizacao: "19/04/2026",
        observacoes: "Cliente de arquitetura.",
        especialidadeInicial: "arquitetura"
      }
    ],
    servicos: [
      {
        id: "s1",
        empresa: "Gransafety",
        token: "GRAN-CLIENTE-001",
        area: "engenharia",
        titulo: "Projeto Estrutural do Galpão",
        status: "Ativo",
        descricao: "Projeto estrutural com documentação técnica liberada.",
        data: "20/04/2026",
        linkVisualizar: "#",
        linkBaixar: "#",
        tituloDocumento: "Projeto Estrutural do Galpão",
        tipoDocumento: "PDF",
        linkDocumento: "#",
        notificacao: "Projeto estrutural liberado no portal."
      },
      {
        id: "s2",
        empresa: "Gransafety",
        token: "GRAN-CLIENTE-001",
        area: "seguranca",
        titulo: "PGR da Empresa",
        status: "Ativo",
        descricao: "Programa de Gerenciamento de Riscos disponível no portal.",
        data: "20/04/2026",
        linkVisualizar: "#",
        linkBaixar: "#",
        tituloDocumento: "PGR da Empresa",
        tipoDocumento: "PDF",
        linkDocumento: "#",
        notificacao: "Documento de SST liberado."
      },
      {
        id: "s3",
        empresa: "Empresa Exemplo",
        token: "ARQ-2026-CLIENTE",
        area: "arquitetura",
        titulo: "Estudo Arquitetônico Residencial",
        status: "Ativo",
        descricao: "Proposta inicial do projeto arquitetônico.",
        data: "19/04/2026",
        linkVisualizar: "#",
        linkBaixar: "#",
        tituloDocumento: "Memorial Descritivo",
        tipoDocumento: "PDF",
        linkDocumento: "#",
        notificacao: "Estudo arquitetônico cadastrado."
      }
    ],
    logs: []
  };

  /* =========================================
     STORAGE
  ========================================= */

  function saveAdminSession(user) {
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(user));
    } catch (error) {
      console.warn("Erro ao salvar sessão:", error);
    }
  }

  function getSavedAdminSession() {
    try {
      const saved = localStorage.getItem(ADMIN_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  function clearAdminSession() {
    try {
      localStorage.removeItem(ADMIN_STORAGE_KEY);
    } catch (error) {
      console.warn("Erro ao limpar sessão:", error);
    }
  }

  function saveLogsLocal(logs) {
    try {
      const safeLogs = Array.isArray(logs) ? logs.slice(0, MAX_LOCAL_LOGS) : [];
      localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(safeLogs));
    } catch (error) {
      console.warn("Erro ao salvar logs:", error);
    }
  }

  function getLogsLocal() {
    try {
      const saved = localStorage.getItem(LOGS_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  /* =========================================
     HELPERS
  ========================================= */

  function safeText(value, fallback = "---") {
    const text = String(value ?? "").trim();
    return text || fallback;
  }

  function escapeHtml(value = "") {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalizeText(value = "") {
    return String(value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function getCurrentDateBR() {
    return new Date().toLocaleDateString("pt-BR");
  }

  function getCurrentTimeBR() {
    return new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  function getCurrentShortTimeBR() {
    return new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function generateId(prefix = "ID") {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 9999)}`;
  }

  function hasAppsScript() {
    return Boolean(
      APPS_SCRIPT_URL &&
      !APPS_SCRIPT_URL.includes("COLE_AQUI") &&
      !APPS_SCRIPT_URL.includes("SUA_URL")
    );
  }

  function createToast(type = "info", title = "Aviso", message = "") {
    if (!toastContainer) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;

    let iconClass = "fa-circle-info";
    if (type === "success") iconClass = "fa-circle-check";
    if (type === "error") iconClass = "fa-circle-xmark";
    if (type === "warning") iconClass = "fa-triangle-exclamation";

    toast.innerHTML = `
      <div class="toast__icon">
        <i class="fa-solid ${iconClass}"></i>
      </div>
      <div class="toast__content">
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(message)}</p>
      </div>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-8px)";
      toast.style.transition = "0.3s ease";
    }, 3200);

    setTimeout(() => {
      toast.remove();
    }, 3700);
  }

  function setButtonLoading(button, loadingText) {
    if (!button) return () => {};

    const oldHtml = button.innerHTML;

    button.disabled = true;
    button.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${escapeHtml(loadingText)}`;

    return () => {
      button.disabled = false;
      button.innerHTML = oldHtml;
    };
  }

  function shakeLoginCard() {
    if (!adminLoginCard) return;

    adminLoginCard.classList.remove("shake");
    void adminLoginCard.offsetWidth;
    adminLoginCard.classList.add("shake");

    setTimeout(() => {
      adminLoginCard.classList.remove("shake");
    }, 500);
  }

  function generateToken() {
    const empresaBase = empresaNovo?.value.trim() || "GRAN";

    const cleaned = empresaBase
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .join("-")
      .toUpperCase();

    const random = Math.floor(100 + Math.random() * 900);
    const year = new Date().getFullYear();

    return `${cleaned || "GRAN"}-${year}-${random}`;
  }

  function normalizeArea(area = "") {
    return String(area).trim().toLowerCase();
  }

  function formatArea(area = "") {
    const normalized = normalizeArea(area);

    if (normalized === "engenharia") return "Engenharia Civil";
    if (normalized === "seguranca") return "Saúde e Segurança";
    if (normalized === "arquitetura") return "Arquitetura";

    return area || "---";
  }

  function buildStatusBadge(status = "") {
    const normalized = String(status || "inativo").toLowerCase();

    return `<span class="status-badge ${escapeHtml(normalized)}">
      ${normalized === "ativo" ? "Ativo" : "Inativo"}
    </span>`;
  }

  function buildAreaBadge(area = "") {
    return `<span class="area-badge">${escapeHtml(formatArea(area))}</span>`;
  }

  function detectDeviceType() {
    const ua = navigator.userAgent || "";

    if (/ipad|tablet|playbook|silk/i.test(ua)) return "Tablet";
    if (/mobi|android|iphone|ipod|blackberry|phone/i.test(ua)) return "Mobile";

    return "PC";
  }

  function detectOperatingSystem() {
    const ua = navigator.userAgent || "";

    if (/windows nt/i.test(ua)) return "Windows";
    if (/android/i.test(ua)) return "Android";
    if (/iphone|ipad|ipod/i.test(ua)) return "iOS";
    if (/mac os x/i.test(ua)) return "macOS";
    if (/linux/i.test(ua)) return "Linux";

    return "Desconhecido";
  }

  function detectBrowser() {
    const ua = navigator.userAgent || "";

    if (/edg/i.test(ua)) return "Microsoft Edge";
    if (/opr|opera/i.test(ua)) return "Opera";
    if (/chrome|crios/i.test(ua)) return "Google Chrome";
    if (/firefox|fxios/i.test(ua)) return "Mozilla Firefox";
    if (/safari/i.test(ua)) return "Safari";

    return "Outro";
  }

  async function getPublicIP() {
    try {
      const response = await fetch("https://api.ipify.org?format=json");
      const data = await response.json();
      return data?.ip || "Indisponível";
    } catch {
      return "Indisponível";
    }
  }

  function buildAccessLog(user, ip = "Indisponível") {
    return {
      id: generateId("LOG"),
      nome: user.nome,
      email: user.email,
      cargo: user.cargo,
      data: getCurrentDateBR(),
      hora: getCurrentTimeBR(),
      dispositivo: detectDeviceType(),
      navegador: detectBrowser(),
      sistema: detectOperatingSystem(),
      ip,
      localizacao: "Aproximada pelo IP / indisponível no navegador"
    };
  }

  /* =========================================
     API
  ========================================= */

  async function fetchApi(params = {}) {
    if (!hasAppsScript()) {
      return {
        success: false,
        message: "Apps Script não configurado."
      };
    }

    const query = new URLSearchParams(params).toString();
    const url = `${APPS_SCRIPT_URL}?${query}`;

    const response = await fetch(url);

    try {
      return await response.json();
    } catch {
      return {
        success: response.ok,
        message: response.ok ? "Operação concluída." : "Erro na requisição."
      };
    }
  }

  async function loadAdminData() {
    if (hasAppsScript()) {
      try {
        const data = await fetchApi({ action: "admin_list" });

        if (data?.success) {
          adminData = {
            clientes: Array.isArray(data.clientes) ? data.clientes : [],
            servicos: Array.isArray(data.servicos) ? data.servicos : [],
            logs: Array.isArray(data.logs) ? data.logs : getLogsLocal()
          };

          renderEverything();
          return;
        }
      } catch (error) {
        console.warn("Erro ao carregar Apps Script:", error);
      }
    }

    adminData = {
      clientes: structuredClone(demoData.clientes),
      servicos: structuredClone(demoData.servicos),
      logs: getLogsLocal()
    };

    renderEverything();
  }

  async function createClientApi(payload) {
    if (hasAppsScript()) {
      return fetchApi({
        action: "create_client",
        ...payload
      });
    }

    const tokenExists = adminData.clientes.some(
      (client) => normalizeText(client.token) === normalizeText(payload.token)
    );

    if (tokenExists) {
      return {
        success: false,
        message: "Já existe um cliente com esse token."
      };
    }

    adminData.clientes.push(payload);

    return {
      success: true,
      message: "Cliente cadastrado com sucesso."
    };
  }

  async function createServiceApi(payload) {
    if (hasAppsScript()) {
      return fetchApi({
        action: "create_service",
        ...payload
      });
    }

    const client = adminData.clientes.find(
      (item) => normalizeText(item.token) === normalizeText(payload.token)
    );

    if (!client) {
      return {
        success: false,
        message: "Cliente/token não encontrado."
      };
    }

    adminData.servicos.push({
      ...payload,
      empresa: client.empresa
    });

    client.ultimaAtualizacao = payload.data;

    return {
      success: true,
      message: "Serviço adicionado com sucesso."
    };
  }

  async function updateClientApi(payload) {
    if (hasAppsScript()) {
      return fetchApi({
        action: "update_client",
        ...payload
      });
    }

    const clientIndex = adminData.clientes.findIndex(
      (item) => item.id === payload.id || item.token === payload.originalToken
    );

    if (clientIndex === -1) {
      return {
        success: false,
        message: "Cliente não encontrado para atualização."
      };
    }

    const anotherClientWithToken = adminData.clientes.find(
      (item, index) =>
        index !== clientIndex &&
        normalizeText(item.token) === normalizeText(payload.token)
    );

    if (anotherClientWithToken) {
      return {
        success: false,
        message: "Já existe outro cliente usando esse token."
      };
    }

    const oldToken = adminData.clientes[clientIndex].token;

    adminData.clientes[clientIndex] = {
      ...adminData.clientes[clientIndex],
      empresa: payload.empresa,
      token: payload.token,
      responsavel: payload.responsavel,
      telefone: payload.telefone,
      email: payload.email,
      cidade: payload.cidade,
      status: payload.status,
      ultimaAtualizacao: payload.ultimaAtualizacao,
      observacoes: payload.observacoes
    };

    adminData.servicos = adminData.servicos.map((service) => {
      if (service.token === oldToken) {
        return {
          ...service,
          token: payload.token,
          empresa: payload.empresa
        };
      }

      return service;
    });

    return {
      success: true,
      message: "Cliente atualizado com sucesso."
    };
  }

  async function deleteClientApi(payload) {
    if (hasAppsScript()) {
      return fetchApi({
        action: "delete_client",
        ...payload
      });
    }

    const client = adminData.clientes.find(
      (item) => item.id === payload.id || item.token === payload.token
    );

    if (!client) {
      return {
        success: false,
        message: "Cliente não encontrado."
      };
    }

    adminData.clientes = adminData.clientes.filter(
      (item) => item.id !== client.id && item.token !== client.token
    );

    adminData.servicos = adminData.servicos.filter(
      (service) => service.token !== client.token
    );

    return {
      success: true,
      message: "Cliente excluído com sucesso."
    };
  }

  async function registerAccessLogApi(log) {
    const localLogs = getLogsLocal();
    const updatedLogs = [log, ...localLogs].slice(0, MAX_LOCAL_LOGS);

    saveLogsLocal(updatedLogs);
    adminData.logs = updatedLogs;

    if (hasAppsScript()) {
      try {
        await fetchApi({
          action: "log_access",
          id: log.id,
          nome: log.nome,
          email: log.email,
          cargo: log.cargo,
          data: log.data,
          hora: log.hora,
          dispositivo: log.dispositivo,
          navegador: log.navegador,
          sistema: log.sistema,
          ip: log.ip,
          localizacao: log.localizacao
        });
      } catch (error) {
        console.warn("Erro ao registrar log:", error);
      }
    }

    renderLogs();
  }

    async function loadLogsApi() {
    if (hasAppsScript()) {
      try {
        const response = await fetchApi({ action: "list_logs" });

        if (response?.success && Array.isArray(response.logs)) {
          adminData.logs = response.logs;
          saveLogsLocal(response.logs);
          renderLogs();
          return;
        }
      } catch (error) {
        console.warn("Erro ao carregar logs:", error);
      }
    }

    adminData.logs = getLogsLocal();
    renderLogs();
  }

  /* =========================================
     LOGIN
  ========================================= */

  function setUserPhoto(user) {
    if (!loggedUserPhoto) return;

    loggedUserPhoto.onerror = null;
    loggedUserPhoto.src = user?.foto || DEFAULT_USER_PHOTO;

    loggedUserPhoto.onerror = function () {
      this.onerror = null;
      this.src = DEFAULT_USER_PHOTO;
    };
  }

  async function registerLoginAccess(user) {
    const ip = await getPublicIP();
    const log = buildAccessLog(user, ip);
    await registerAccessLogApi(log);
  }

  function showApp(user, registerLog = false) {
    currentAdminUser = user;

    adminLoginScreen?.classList.add("hidden");
    adminApp?.classList.remove("locked");

    if (loggedUserName) loggedUserName.textContent = user.nome || "Funcionário";
    if (loggedUserRole) loggedUserRole.textContent = user.cargo || "Cargo";

    setUserPhoto(user);

    setTimeout(() => {
      adminLoader?.classList.add("hidden");
    }, 1000);

    loadAdminData();

    if (registerLog) {
      registerLoginAccess(user);
    }
  }

  function showLoginScreen() {
    adminApp?.classList.add("locked");
    adminLoginScreen?.classList.remove("hidden");
    adminLoader?.classList.remove("hidden");
  }

  adminLoginForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = adminEmailInput.value.trim().toLowerCase();

    const user = ADMIN_USERS.find(
      (item) => item.email.toLowerCase() === email
    );

    if (!user) {
      shakeLoginCard();
      createToast(
        "error",
        "E-mail não cadastrado",
        "Este e-mail não tem permissão para acessar o painel administrativo."
      );
      return;
    }

    saveAdminSession(user);

    createToast(
      "success",
      "Acesso liberado",
      `Bem-vindo ao painel, ${user.nome}.`
    );

    showApp(user, true);
  });

  logoutAdminBtn?.addEventListener("click", () => {
    clearAdminSession();

    createToast(
      "info",
      "Sessão encerrada",
      "Você saiu do painel administrativo."
    );

    setTimeout(() => {
      location.reload();
    }, 600);
  });

  /* =========================================
     NAVEGAÇÃO / LINKS
  ========================================= */

  function setTab(tabName) {
    if (!tabName) return;

    sidebarLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.tab === tabName);
    });

    tabSections.forEach((section) => {
      section.classList.toggle("active", section.id === `tab-${tabName}`);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (tabName === "logs-acesso") {
      loadLogsApi();
    }
  }

  sidebarLinks.forEach((link) => {
    link.addEventListener("click", () => setTab(link.dataset.tab));
  });

  quickTabButtons.forEach((button) => {
    button.addEventListener("click", () => setTab(button.dataset.goTab));
  });

  function openExternalUrl(url, emptyMessage) {
    if (!url || url.includes("AQUI") || url.includes("SUA-PAGINA")) {
      createToast("warning", "Link não configurado", emptyMessage);
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  }

  openSheetBtn?.addEventListener("click", (event) => {
    event.preventDefault();
    openExternalUrl(PLANILHA_URL, "Configure a URL da planilha no script.js.");
  });

  openSheetBtnQuick?.addEventListener("click", (event) => {
    event.preventDefault();
    openExternalUrl(PLANILHA_URL, "Configure a URL da planilha no script.js.");
  });

  openSiteBtn?.addEventListener("click", (event) => {
    event.preventDefault();
    openExternalUrl(GRANHUB_SITE_URL, "Configure a URL do site GranHub no script.js.");
  });

  openSiteBtnQuick?.addEventListener("click", (event) => {
    event.preventDefault();
    openExternalUrl(GRANHUB_SITE_URL, "Configure a URL do site GranHub no script.js.");
  });

  /* =========================================
     RENDERIZAÇÃO
  ========================================= */

  function renderStats() {
    const clientes = adminData.clientes || [];
    const servicos = adminData.servicos || [];

    const ativos = clientes.filter((item) => item.status === "ativo").length;
    const inativos = clientes.filter((item) => item.status === "inativo").length;

    const engenharia = servicos.filter((item) => normalizeArea(item.area) === "engenharia").length;
    const seguranca = servicos.filter((item) => normalizeArea(item.area) === "seguranca").length;
    const arquitetura = servicos.filter((item) => normalizeArea(item.area) === "arquitetura").length;

    if (statTotalClientes) statTotalClientes.textContent = clientes.length;
    if (statTokensAtivos) statTokensAtivos.textContent = ativos;
    if (statTotalServicos) statTotalServicos.textContent = servicos.length;
    if (statUltimaLeitura) statUltimaLeitura.textContent = getCurrentShortTimeBR();

    if (summaryAtivos) summaryAtivos.textContent = ativos;
    if (summaryInativos) summaryInativos.textContent = inativos;
    if (summaryEngenharia) summaryEngenharia.textContent = engenharia;
    if (summarySeguranca) summarySeguranca.textContent = seguranca;
    if (summaryArquitetura) summaryArquitetura.textContent = arquitetura;
  }

  function fillClientSelects() {
    const clients = adminData.clientes || [];

    if (tokenServico) tokenServico.innerHTML = `<option value="">Selecione um cliente</option>`;
    if (clienteEditarSelect) clienteEditarSelect.innerHTML = `<option value="">Selecione um cliente</option>`;
    if (clienteExcluirSelect) clienteExcluirSelect.innerHTML = `<option value="">Selecione um cliente</option>`;

    clients.forEach((client) => {
      const label = `${safeText(client.empresa, "Empresa")} — ${safeText(client.token, "Token")}`;

      if (tokenServico) {
        const option = document.createElement("option");
        option.value = client.token;
        option.textContent = label;
        tokenServico.appendChild(option);
      }

      if (clienteEditarSelect) {
        const option = document.createElement("option");
        option.value = client.id || client.token;
        option.textContent = label;
        clienteEditarSelect.appendChild(option);
      }

      if (clienteExcluirSelect) {
        const option = document.createElement("option");
        option.value = client.id || client.token;
        option.textContent = label;
        clienteExcluirSelect.appendChild(option);
      }
    });
  }

  function renderClientsTable(filter = "") {
    if (!clientesTableBody) return;

    const clients = adminData.clientes || [];
    const term = normalizeText(filter);

    const filtered = clients.filter((client) => {
      if (!term) return true;

      return (
        normalizeText(client.empresa).includes(term) ||
        normalizeText(client.token).includes(term) ||
        normalizeText(client.responsavel).includes(term) ||
        normalizeText(client.telefone).includes(term) ||
        normalizeText(client.email).includes(term)
      );
    });

    if (!filtered.length) {
      clientesTableBody.innerHTML = `
        <tr>
          <td colspan="7" class="empty-row">Nenhum cliente encontrado.</td>
        </tr>
      `;
      return;
    }

    clientesTableBody.innerHTML = filtered.map((client) => `
      <tr>
        <td>${escapeHtml(safeText(client.empresa))}</td>
        <td>${escapeHtml(safeText(client.token))}</td>
        <td>${escapeHtml(safeText(client.responsavel))}</td>
        <td>${escapeHtml(safeText(client.telefone))}</td>
        <td>${buildStatusBadge(client.status || "inativo")}</td>
        <td>${escapeHtml(safeText(client.criadoEm))}</td>
        <td>${escapeHtml(safeText(client.ultimaAtualizacao))}</td>
      </tr>
    `).join("");
  }

  function renderServicesTable(filter = "") {
    if (!servicosTableBody) return;

    const services = adminData.servicos || [];
    const term = normalizeText(filter);

    const filtered = services.filter((service) => {
      if (!term) return true;

      return (
        normalizeText(service.empresa).includes(term) ||
        normalizeText(service.token).includes(term) ||
        normalizeText(service.titulo).includes(term) ||
        normalizeText(service.area).includes(term) ||
        normalizeText(service.status).includes(term)
      );
    });

    if (!filtered.length) {
      servicosTableBody.innerHTML = `
        <tr>
          <td colspan="7" class="empty-row">Nenhum serviço encontrado.</td>
        </tr>
      `;
      return;
    }

    servicosTableBody.innerHTML = filtered.map((service) => {
      const hasLink = service.linkVisualizar && service.linkVisualizar !== "#";
      const link = hasLink
        ? `<a class="link-action" href="${escapeHtml(service.linkVisualizar)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Abrir</a>`
        : `<span style="color:#89a1c6;">Não cadastrado</span>`;

      return `
        <tr>
          <td>${escapeHtml(safeText(service.empresa))}</td>
          <td>${escapeHtml(safeText(service.token))}</td>
          <td>${buildAreaBadge(service.area || "")}</td>
          <td>${escapeHtml(safeText(service.titulo))}</td>
          <td>${escapeHtml(safeText(service.status))}</td>
          <td>${escapeHtml(safeText(service.data))}</td>
          <td>${link}</td>
        </tr>
      `;
    }).join("");
  }

  function renderLogs() {
    if (!logsTableBody) return;

    const logs = adminData.logs || [];

    if (!logs.length) {
      logsTableBody.innerHTML = `
        <tr>
          <td colspan="10" class="empty-row">Nenhum log carregado.</td>
        </tr>
      `;
      return;
    }

    logsTableBody.innerHTML = logs.map((log) => `
      <tr>
        <td>${escapeHtml(safeText(log.nome))}</td>
        <td>${escapeHtml(safeText(log.email))}</td>
        <td>${escapeHtml(safeText(log.cargo))}</td>
        <td>${escapeHtml(safeText(log.data))}</td>
        <td>${escapeHtml(safeText(log.hora))}</td>
        <td>${escapeHtml(safeText(log.dispositivo))}</td>
        <td>${escapeHtml(safeText(log.navegador))}</td>
        <td>${escapeHtml(safeText(log.sistema))}</td>
        <td>${escapeHtml(safeText(log.ip))}</td>
        <td>${escapeHtml(safeText(log.localizacao))}</td>
      </tr>
    `).join("");
  }

  function renderDeletePreview() {
    if (!deletePreview || !clienteExcluirSelect) return;

    const selectedValue = clienteExcluirSelect.value;
    const selectedClient = adminData.clientes.find(
      (item) => (item.id || item.token) === selectedValue
    );

    if (!selectedClient) {
      deletePreview.classList.remove("danger");
      deletePreview.innerHTML = `
        <strong>Nenhum cliente selecionado.</strong>
        <p>Selecione uma conta acima para visualizar os dados antes da exclusão.</p>
      `;
      return;
    }

    deletePreview.classList.add("danger");
    deletePreview.innerHTML = `
      <strong>${escapeHtml(selectedClient.empresa || "Empresa sem nome")}</strong>
      <p>
        Token: <b>${escapeHtml(selectedClient.token || "---")}</b><br>
        Responsável: <b>${escapeHtml(selectedClient.responsavel || "---")}</b><br>
        Telefone: <b>${escapeHtml(selectedClient.telefone || "---")}</b><br>
        Status: <b>${escapeHtml(selectedClient.status || "---")}</b>
      </p>
    `;
  }

  function renderEverything() {
    renderStats();
    fillClientSelects();
    renderClientsTable(buscarClienteInput?.value || "");
    renderServicesTable(buscarServicoInput?.value || "");
    renderLogs();
    renderDeletePreview();
  }

  /* =========================================
     EVENTOS | BUSCAS / ATUALIZAR
  ========================================= */

  buscarClienteInput?.addEventListener("input", () => {
    renderClientsTable(buscarClienteInput.value);
  });

  buscarServicoInput?.addEventListener("input", () => {
    renderServicesTable(buscarServicoInput.value);
  });

  refreshDataBtn?.addEventListener("click", async () => {
    const restore = setButtonLoading(refreshDataBtn, "Atualizando...");

    await loadAdminData();

    restore();

    createToast("success", "Dados atualizados", "As informações foram recarregadas.");
  });

  refreshLogsBtn?.addEventListener("click", async () => {
    const restore = setButtonLoading(refreshLogsBtn, "Atualizando logs...");

    await loadLogsApi();

    restore();

    createToast("success", "Logs atualizados", "A lista de acessos foi atualizada.");
  });

  gerarTokenBtn?.addEventListener("click", () => {
    tokenNovo.value = generateToken();

    createToast("success", "Token gerado", "Um novo token foi gerado automaticamente.");
  });

  /* =========================================
     EVENTOS | CADASTRAR CLIENTE
  ========================================= */

  formNovoCliente?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitBtn = formNovoCliente.querySelector(".submit-btn");
    const restore = setButtonLoading(submitBtn, "Cadastrando...");

    const payload = {
      id: generateId("CLIENTE"),
      empresa: empresaNovo.value.trim(),
      token: tokenNovo.value.trim(),
      responsavel: responsavelNovo.value.trim(),
      telefone: telefoneNovo.value.trim(),
      email: emailNovo.value.trim(),
      cidade: cidadeNovo.value.trim(),
      status: statusNovo.value,
      criadoEm: getCurrentDateBR(),
      ultimaAtualizacao: getCurrentDateBR(),
      observacoes: observacoesNovo.value.trim(),
      especialidadeInicial: especialidadeInicial.value
    };

    if (!payload.empresa || !payload.token || !payload.responsavel || !payload.telefone) {
      restore();
      createToast("error", "Campos obrigatórios", "Preencha empresa, token, responsável e telefone.");
      return;
    }

    const response = await createClientApi(payload);
    restore();

    if (!response?.success) {
      createToast("error", "Erro ao cadastrar", response?.message || "Não foi possível cadastrar.");
      return;
    }

    if (hasAppsScript()) await loadAdminData();
    else renderEverything();

    formNovoCliente.reset();

    createToast("success", "Cliente cadastrado", "O novo cliente/token foi registrado com sucesso.");
    setTab("listar-clientes");
  });

  /* =========================================
     EVENTOS | ADICIONAR SERVIÇO
  ========================================= */

  formNovoServico?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitBtn = formNovoServico.querySelector(".submit-btn");
    const restore = setButtonLoading(submitBtn, "Adicionando...");

    const payload = {
      id: generateId("SERVICO"),
      token: tokenServico.value,
      area: areaServico.value,
      titulo: tituloServico.value.trim(),
      status: statusServico.value,
      descricao: descricaoServico.value.trim(),
      data: getCurrentDateBR(),
      linkVisualizar: linkVisualizarServico.value.trim() || "#",
      linkBaixar: linkBaixarServico.value.trim() || "#",
      tituloDocumento: tituloDocumentoServico.value.trim(),
      tipoDocumento: tipoDocumentoServico.value.trim() || "PDF",
      linkDocumento: linkDocumentoServico.value.trim() || "#",
      notificacao: notificacaoServico.value.trim()
    };

    if (!payload.token || !payload.area || !payload.titulo || !payload.descricao) {
      restore();
      createToast("error", "Campos obrigatórios", "Selecione cliente, área, título e descrição.");
      return;
    }

    const response = await createServiceApi(payload);
    restore();

    if (!response?.success) {
      createToast("error", "Erro ao adicionar", response?.message || "Falha ao adicionar serviço.");
      return;
    }

    if (hasAppsScript()) await loadAdminData();
    else renderEverything();

    formNovoServico.reset();

    createToast("success", "Serviço adicionado", "O serviço foi vinculado ao token com sucesso.");
    setTab("listar-servicos");
  });

  /* =========================================
     EVENTOS | EDITAR CLIENTE
  ========================================= */

  clienteEditarSelect?.addEventListener("change", () => {
    const selectedValue = clienteEditarSelect.value;

    const selectedClient = adminData.clientes.find(
      (item) => (item.id || item.token) === selectedValue
    );

    if (!selectedClient) {
      formEditarCliente?.reset();
      return;
    }

    empresaEditar.value = selectedClient.empresa || "";
    tokenEditar.value = selectedClient.token || "";
    responsavelEditar.value = selectedClient.responsavel || "";
    telefoneEditar.value = selectedClient.telefone || "";
    emailEditar.value = selectedClient.email || "";
    cidadeEditar.value = selectedClient.cidade || "";
    statusEditar.value = selectedClient.status || "ativo";
    ultimaAtualizacaoEditar.value = selectedClient.ultimaAtualizacao || "";
    dataCriacaoEditar.value = selectedClient.criadoEm || "";
    observacoesEditar.value = selectedClient.observacoes || "";
  });

  formEditarCliente?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const selectedValue = clienteEditarSelect.value;

    const selectedClient = adminData.clientes.find(
      (item) => (item.id || item.token) === selectedValue
    );

    if (!selectedClient) {
      createToast("error", "Cliente não selecionado", "Selecione um cliente para editar.");
      return;
    }

    const submitBtn = formEditarCliente.querySelector(".submit-btn");
    const restore = setButtonLoading(submitBtn, "Atualizando...");

    const payload = {
      id: selectedClient.id || "",
      originalToken: selectedClient.token,
      empresa: empresaEditar.value.trim(),
      token: tokenEditar.value.trim(),
      responsavel: responsavelEditar.value.trim(),
      telefone: telefoneEditar.value.trim(),
      email: emailEditar.value.trim(),
      cidade: cidadeEditar.value.trim(),
      status: statusEditar.value,
      ultimaAtualizacao: getCurrentDateBR(),
      observacoes: observacoesEditar.value.trim()
    };

    if (!payload.empresa || !payload.token || !payload.responsavel || !payload.telefone) {
      restore();
      createToast("error", "Campos obrigatórios", "Preencha empresa, token, responsável e telefone.");
      return;
    }

    const response = await updateClientApi(payload);
    restore();

    if (!response?.success) {
      createToast("error", "Erro ao atualizar", response?.message || "Falha ao atualizar.");
      return;
    }

    if (hasAppsScript()) await loadAdminData();
    else renderEverything();

    formEditarCliente.reset();
    clienteEditarSelect.value = "";

    createToast("success", "Cliente atualizado", "Os dados do cliente foram atualizados.");
    setTab("listar-clientes");
  });

  /* =========================================
     EVENTOS | EXCLUIR CLIENTE
  ========================================= */

  clienteExcluirSelect?.addEventListener("change", renderDeletePreview);

  formExcluirCliente?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const selectedValue = clienteExcluirSelect.value;

    const selectedClient = adminData.clientes.find(
      (item) => (item.id || item.token) === selectedValue
    );

    if (!selectedClient) {
      createToast("error", "Cliente não selecionado", "Selecione um cliente para excluir.");
      return;
    }

    if (deletePasswordInput.value.trim() !== DELETE_PASSWORD) {
      createToast("error", "Senha incorreta", "A senha de autorização está incorreta.");
      return;
    }

    if (deleteConfirmInput.value.trim().toUpperCase() !== "EXCLUIR") {
      createToast("warning", "Confirmação obrigatória", "Digite EXCLUIR para confirmar.");
      return;
    }

    const confirmed = confirm(`Tem certeza que deseja excluir "${selectedClient.empresa}"?`);

    if (!confirmed) return;

    const submitBtn = formExcluirCliente.querySelector(".submit-btn");
    const restore = setButtonLoading(submitBtn, "Excluindo...");

    const response = await deleteClientApi({
      id: selectedClient.id || "",
      token: selectedClient.token,
      empresa: selectedClient.empresa
    });

    restore();

    if (!response?.success) {
      createToast("error", "Erro ao excluir", response?.message || "Não foi possível excluir.");
      return;
    }

    if (hasAppsScript()) await loadAdminData();
    else renderEverything();

    formExcluirCliente.reset();
    renderDeletePreview();

    createToast("success", "Cadastro excluído", "O cliente foi removido com sucesso.");
    setTab("listar-clientes");
  });

  /* =========================================
     INICIALIZAÇÃO
  ========================================= */

  const savedUser = getSavedAdminSession();

  if (savedUser) {
    showApp(savedUser, false);
  } else {
    showLoginScreen();
    adminData.logs = getLogsLocal();
    renderLogs();
  }
});