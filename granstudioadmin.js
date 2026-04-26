document.addEventListener("DOMContentLoaded", function () {
  const API_URL = "https://script.google.com/macros/s/AKfycbxaI4ZxsdOvJGrMPp1U3aJeONd5pJ9te_SAH7CfhOMIWLIpGfcT-m7Hk0kbwtvuNljZ/exec";

  const adminLoader = document.getElementById("adminLoader");
  const toastArea = document.getElementById("toastArea");

  const tabs = document.querySelectorAll(".side-tab");
  const sections = document.querySelectorAll(".panel-section");
  const quickButtons = document.querySelectorAll("[data-go-tab]");

  const form = document.getElementById("projectForm");
  const projectsList = document.getElementById("projectsList");

  const projectId = document.getElementById("projectId");
  const titulo = document.getElementById("titulo");
  const categoria = document.getElementById("categoria");
  const descricao = document.getElementById("descricao");
  const imagemPrincipal = document.getElementById("imagemPrincipal");
  const imagem1 = document.getElementById("imagem1");
  const imagem2 = document.getElementById("imagem2");
  const imagem3 = document.getElementById("imagem3");
  const status = document.getElementById("status");

  const formModeLabel = document.getElementById("formModeLabel");
  const formTitle = document.getElementById("formTitle");
  const clearFormBtn = document.getElementById("clearFormBtn");
  const cancelEditBtn = document.getElementById("cancelEditBtn");
  const reloadProjectsBtn = document.getElementById("reloadProjectsBtn");
  const searchProject = document.getElementById("searchProject");

  const previewImage = document.getElementById("previewImage");
  const previewTitle = document.getElementById("previewTitle");
  const previewCategory = document.getElementById("previewCategory");
  const previewImageBox = document.querySelector(".preview-image");

  const totalProjects = document.getElementById("totalProjects");
  const publishedProjects = document.getElementById("publishedProjects");
  const draftProjects = document.getElementById("draftProjects");
  const lastRead = document.getElementById("lastRead");

  const residentialCount = document.getElementById("residentialCount");
  const commercialCount = document.getElementById("commercialCount");
  const interiorCount = document.getElementById("interiorCount");
  const facadeCount = document.getElementById("facadeCount");

  let allProjects = [];

  initPanel();

  async function initPanel() {
    if (cancelEditBtn) cancelEditBtn.style.display = "none";

    setupTabs();
    setupEvents();
    updatePreview();

    await loadProjects();

    setTimeout(function () {
      if (adminLoader) {
        adminLoader.style.opacity = "0";
        adminLoader.style.visibility = "hidden";
        adminLoader.style.pointerEvents = "none";
      }
    }, 900);
  }

  function setupTabs() {
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const tabName = tab.dataset.tab;
        openTab(tabName);
      });
    });

    quickButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const tabName = button.dataset.goTab;
        openTab(tabName);
      });
    });
  }

  function openTab(tabName) {
    tabs.forEach(function (tab) {
      tab.classList.toggle("active", tab.dataset.tab === tabName);
    });

    sections.forEach(function (section) {
      section.classList.toggle("active", section.id === tabName);
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function setupEvents() {
    if (form) form.addEventListener("submit", saveProject);
    if (clearFormBtn) clearFormBtn.addEventListener("click", clearForm);
    if (cancelEditBtn) cancelEditBtn.addEventListener("click", clearForm);

    if (reloadProjectsBtn) {
      reloadProjectsBtn.addEventListener("click", function () {
        loadProjects(true);
      });
    }

    if (searchProject) {
      searchProject.addEventListener("input", function () {
        const term = searchProject.value.trim().toLowerCase();

        const filtered = allProjects.filter(function (project) {
          return (
            String(project.titulo || "").toLowerCase().includes(term) ||
            String(project.categoria || "").toLowerCase().includes(term) ||
            String(project.status || "").toLowerCase().includes(term)
          );
        });

        renderProjectList(filtered);
      });
    }

    [titulo, categoria, imagemPrincipal].forEach(function (field) {
      if (!field) return;

      field.addEventListener("input", updatePreview);
      field.addEventListener("change", updatePreview);
    });
  }

  async function loadProjects(showNotification = false) {
    try {
      if (projectsList) {
        projectsList.innerHTML = `
          <div class="list-loading">Carregando projetos...</div>
        `;
      }

      const response = await fetch(`${API_URL}?action=listarProjetos&t=${Date.now()}`);
      const data = await response.json();

      allProjects = Array.isArray(data) ? data : [];

      updateDashboard();
      renderProjectList(allProjects);

      if (showNotification) {
        showToast("Dados atualizados com sucesso.", "success");
      }
    } catch (error) {
      console.error("Erro ao carregar projetos:", error);

      if (projectsList) {
        projectsList.innerHTML = `
          <div class="list-error">Erro ao carregar projetos. Verifique a API.</div>
        `;
      }

      showToast("Erro ao carregar projetos. Verifique o Apps Script.", "error");
    }
  }

  async function saveProject(event) {
    event.preventDefault();

    const editing = Boolean(projectId.value);

    const payload = {
      action: editing ? "editarProjeto" : "registrarProjeto",
      id: projectId.value,
      titulo: titulo.value.trim(),
      categoria: categoria.value.trim(),
      descricao: descricao.value.trim(),
      imagemPrincipal: imagemPrincipal.value.trim(),
      imagem1: imagem1.value.trim(),
      imagem2: imagem2.value.trim(),
      imagem3: imagem3.value.trim(),
      status: status.value.trim()
    };

    if (
      !payload.titulo ||
      !payload.categoria ||
      !payload.descricao ||
      !payload.imagemPrincipal ||
      !payload.imagem1 ||
      !payload.imagem2 ||
      !payload.imagem3
    ) {
      showToast("Preencha todos os campos antes de salvar.", "error");
      return;
    }

    try {
      showToast(editing ? "Salvando alterações..." : "Cadastrando projeto...", "info");

      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!result.success) {
        showToast(result.message || "Não foi possível salvar o projeto.", "error");
        return;
      }

      showToast(
        editing ? "Projeto editado com sucesso!" : "Projeto cadastrado com sucesso!",
        "success"
      );

      clearForm();
      await loadProjects();
      openTab("projects");
    } catch (error) {
      console.error("Erro ao salvar projeto:", error);
      showToast("Erro ao salvar. Verifique a conexão com a API.", "error");
    }
  }

  function renderProjectList(projects) {
    if (!projectsList) return;

    projectsList.innerHTML = "";

    if (!projects.length) {
      projectsList.innerHTML = `
        <div class="list-empty">Nenhum projeto encontrado.</div>
      `;
      return;
    }

    projects.forEach(function (project) {
      const item = document.createElement("article");
      item.className = "project-item";

      item.innerHTML = `
        <img src="${escapeHTML(project.imagemPrincipal || "")}" alt="${escapeHTML(project.titulo || "Projeto")}">

        <div class="project-info-list">
          <strong>${escapeHTML(project.titulo || "Sem título")}</strong>
          <small>${escapeHTML(project.categoria || "Sem categoria")}</small>
          <p>${escapeHTML(project.descricao || "Sem descrição")}</p>
          <span class="project-status ${escapeHTML(String(project.status || "rascunho").toLowerCase())}">
            ${escapeHTML(project.status || "rascunho")}
          </span>
        </div>

        <div class="project-actions">
          <button class="edit-btn" type="button">Editar</button>
          <button class="delete-btn" type="button">Excluir</button>
        </div>
      `;

      item.querySelector(".edit-btn").addEventListener("click", function () {
        fillForm(project);
      });

      item.querySelector(".delete-btn").addEventListener("click", function () {
        deleteProject(project.id);
      });

      projectsList.appendChild(item);
    });
  }

  function fillForm(project) {
    projectId.value = project.id || "";
    titulo.value = project.titulo || "";
    categoria.value = project.categoria || "";
    descricao.value = project.descricao || "";
    imagemPrincipal.value = project.imagemPrincipal || "";
    imagem1.value = project.imagem1 || "";
    imagem2.value = project.imagem2 || "";
    imagem3.value = project.imagem3 || "";
    status.value = project.status || "publicado";

    if (formModeLabel) formModeLabel.textContent = "Editando projeto";
    if (formTitle) formTitle.textContent = "Editar projeto";
    if (cancelEditBtn) cancelEditBtn.style.display = "inline-flex";

    updatePreview();
    openTab("newProject");
    showToast("Projeto carregado para edição.", "info");
  }

  async function deleteProject(id) {
    if (!id) {
      showToast("Projeto inválido para exclusão.", "error");
      return;
    }

    const confirmed = confirm("Tem certeza que deseja excluir este projeto?");
    if (!confirmed) return;

    try {
      showToast("Excluindo projeto...", "info");

      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "excluirProjeto",
          id: id
        })
      });

      const result = await response.json();

      if (!result.success) {
        showToast(result.message || "Erro ao excluir projeto.", "error");
        return;
      }

      showToast("Projeto excluído com sucesso!", "success");
      await loadProjects();
    } catch (error) {
      console.error("Erro ao excluir projeto:", error);
      showToast("Erro ao excluir projeto. Verifique a API.", "error");
    }
  }

  function clearForm() {
    if (form) form.reset();

    projectId.value = "";
    status.value = "publicado";

    if (formModeLabel) formModeLabel.textContent = "Cadastro inicial";
    if (formTitle) formTitle.textContent = "Cadastrar novo projeto";
    if (cancelEditBtn) cancelEditBtn.style.display = "none";

    updatePreview();
  }

  function updatePreview() {
    if (previewTitle) {
      previewTitle.textContent = titulo.value.trim() || "Título do projeto";
    }

    if (previewCategory) {
      previewCategory.textContent = categoria.value.trim() || "Categoria";
    }

    if (!previewImage || !previewImageBox) return;

    const imageUrl = imagemPrincipal.value.trim();

    if (imageUrl) {
      previewImage.src = imageUrl;
      previewImageBox.classList.add("has-image");
    } else {
      previewImage.removeAttribute("src");
      previewImageBox.classList.remove("has-image");
    }
  }

  function updateDashboard() {
    const total = allProjects.length;

    const published = allProjects.filter(function (project) {
      return String(project.status || "").trim().toLowerCase() === "publicado";
    }).length;

    const drafts = allProjects.filter(function (project) {
      return String(project.status || "").trim().toLowerCase() === "rascunho";
    }).length;

    const residential = countCategory("Residencial");
    const commercial = countCategory("Comercial");
    const interior = countCategory("Interiores");
    const facade = countCategory("Fachadas");

    animateNumber(totalProjects, total);
    animateNumber(publishedProjects, published);
    animateNumber(draftProjects, drafts);
    animateNumber(residentialCount, residential);
    animateNumber(commercialCount, commercial);
    animateNumber(interiorCount, interior);
    animateNumber(facadeCount, facade);

    if (lastRead) {
      const now = new Date();
      lastRead.textContent = now.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
      });
    }
  }

  function countCategory(categoryName) {
    return allProjects.filter(function (project) {
      return String(project.categoria || "").trim().toLowerCase() === categoryName.toLowerCase();
    }).length;
  }

  function animateNumber(element, target) {
    if (!element) return;

    const start = Number(element.textContent) || 0;
    const duration = 550;
    const startTime = performance.now();

    function update(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.round(start + (target - start) * progress);

      element.textContent = value;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  function showToast(message, type = "success") {
    if (!toastArea) {
      alert(message);
      return;
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;

    const icon = type === "success" ? "✓" : type === "error" ? "!" : "i";
    const title = type === "success" ? "Sucesso" : type === "error" ? "Atenção" : "Informação";

    toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-content">
        <strong>${title}</strong>
        <span>${escapeHTML(message)}</span>
      </div>
    `;

    toastArea.appendChild(toast);

    setTimeout(function () {
      toast.classList.add("toast-hide");

      setTimeout(function () {
        toast.remove();
      }, 350);
    }, 3600);
  }

  function escapeHTML(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});

/// BOTÃO VOLTAR PRO GRANHUB
// EFEITO DE ENTRADA SUAVE
window.addEventListener("load", () => {
  const btn = document.querySelector(".btn-voltar-granhub");

  btn.style.opacity = "0";
  btn.style.transform = "translateY(50px)";

  setTimeout(() => {
    btn.style.transition = "all 0.6s ease";
    btn.style.opacity = "1";
    btn.style.transform = "translateY(0)";
  }, 500);
});