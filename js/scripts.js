// Aguarda o carregamento do DOM
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("main-form");
    
    if (!form) return; // Só executa se estiver na página do formulário

    // Elementos mapeados para validação
    const fields = {
        nome: document.getElementById("txt-nome"),
        email: document.getElementById("txt-email"),
        tel: document.getElementById("txt-tel"),
        date: document.getElementById("txt-date"),
        pass: document.getElementById("txt-pass"),
        passConf: document.getElementById("txt-pass-conf"),
        bio: document.getElementById("txt-bio"),
        terms: document.getElementById("chk-terms"),
        select: document.getElementById("txt-select")
    };

    // Intercepta o Submit
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Impede o envio nativo
        
        let isValid = true;
        clearAllErrors();

        // 1. Validação do Nome (Mínimo 3 caracteres)
        if (fields.nome.value.trim().length < 3) {
            showError(fields.nome, "O nome é obrigatório e deve conter no mínimo 3 caracteres.");
            isValid = false;
        }

        // 2. Validação do E-mail por REGEX estrita
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(fields.email.value.trim())) {
            showError(fields.email, "Insira um endereço de e-mail válido.");
            isValid = false;
        }

        // 3. Validação do Telefone: (DD) 9XXXX-XXXX por REGEX
        const telRegex = /^\(?\d{2}\)?\s?9\d{4}-?\d{4}$/;
        if (!telRegex.test(fields.tel.value.trim())) {
            showError(fields.tel, "Insira o telefone no formato correto: (DD) 9XXXX-XXXX.");
            isValid = false;
        }

        // 4. Validação da Idade Mínima (16 anos) via Date()
        if (!fields.date.value) {
            showError(fields.date, "A data de nascimento é obrigatória.");
            isValid = false;
        } else {
            const birthDate = new Date(fields.date.value);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }

            if (age < 16) {
                showError(fields.date, "Acesso restrito. Você deve ter no mínimo 16 anos.");
                isValid = false;
            }
        }

        // 5. Validação de Senha (Mínimo 8 caracteres)
        if (fields.pass.value.length < 8) {
            showError(fields.pass, "A senha deve conter pelo menos 8 caracteres.");
            isValid = false;
        }

        // 6. Confirmação de Senha Idêntica
        if (fields.pass.value !== fields.passConf.value || fields.passConf.value === "") {
            showError(fields.passConf, "As senhas informadas não coincidem.");
            isValid = false;
        }

        // 7. Validação do Select de Área
        if (fields.select.value === "") {
            showError(fields.select, "Selecione uma área de atuação principal.");
            isValid = false;
        }

        // 8. Validação de Rádios (Nível de experiência)
        const radioSelected = document.querySelector('input[name="experience"]:checked');
        if (!radioSelected) {
            const radioErrorSpan = document.getElementById("error-radio");
            radioErrorSpan.textContent = "Selecione o seu nível de experiência atual.";
            isValid = false;
        }

        // 9. Validação da Bio (Mínimo 20 caracteres)
        if (fields.bio.value.trim().length < 20) {
            showError(fields.bio, "A biografia profissional deve ter no mínimo 20 caracteres.");
            isValid = false;
        }

        // 10. Validação do Aceite de Termos
        if (!fields.terms.checked) {
            showError(fields.terms, "Você precisa aceitar os termos para continuar.");
            isValid = false;
        }

        // CASO TUDO ESTEJA CORRETO
        if (isValid) {
            const successBox = document.getElementById("success-box");
            successBox.style.display = "block";
            successBox.scrollIntoView({ behavior: "smooth" });
            
            form.reset(); // Reseta o formulário
            document.getElementById('range-val').value = "50"; // Reseta o output visual do range
            
            // Remove as classes de sucesso/erro visual após resetar
            setTimeout(() => {
                successBox.style.display = "none";
            }, 7000);
        }
    });

    // Eventos em tempo real (input) para limpar erros à medida que digita
    Object.values(fields).forEach(field => {
        field.addEventListener("input", () => {
            const container = field.parentElement;
            container.classList.remove("invalid");
            const errorSpan = container.querySelector(".error-msg");
            if (errorSpan) errorSpan.textContent = "";
        });
    });

    // Tratamento específico de input para o campo select
    fields.select.addEventListener("change", () => {
        if(fields.select.value !== "") {
            fields.select.parentElement.classList.remove("invalid");
            fields.select.parentElement.querySelector(".error-msg").textContent = "";
        }
    });

    // Funções Auxiliares de Tratamento Visual
    function showError(element, message) {
        const container = element.parentElement;
        container.classList.add("invalid");
        const errorSpan = container.querySelector(".error-msg");
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }

    function clearAllErrors() {
        document.querySelectorAll(".form-group").forEach(group => {
            group.classList.remove("invalid");
        });
        document.querySelectorAll(".error-msg").forEach(span => {
            span.textContent = "";
        });
    }
});

// ==========================================================================
// ETAPA 3 - CONTROLES DE MULTIMÉDIA, CANVAS E APIS WEB NATIVAS
// ==========================================================================

// Código encapsulado para rodar ao carregar a página da Galeria
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. CONFIGURAÇÕES E MANIPULAÇÃO DO CANVAS 2D ---
    const canvas = document.getElementById("canvas-art");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        const colorPicker = document.getElementById("canvas-color");
        
        // Funcionalidade A: Desenhar formas geométricas distintas
        document.getElementById("btn-draw-shapes").addEventListener("click", () => {
            const chosenColor = colorPicker.value;
            ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpa desenhos prévios
            
            // Retângulo preenchido
            ctx.fillStyle = chosenColor;
            ctx.fillRect(30, 50, 100, 80);
            
            // Círculo preenchido
            ctx.beginPath();
            ctx.arc(220, 90, 45, 0, Math.PI * 2);
            ctx.fillStyle = chosenColor;
            ctx.fill();
            ctx.closePath();
            
            // Triângulo preenchido
            ctx.beginPath();
            ctx.moveTo(330, 140);
            ctx.lineTo(290, 50);
            ctx.lineTo(370, 50);
            ctx.fillStyle = chosenColor;
            ctx.fill();
            ctx.closePath();
        });

        // Funcionalidade B: Aplicar Gradiente Linear total no Canvas
        document.getElementById("btn-draw-gradient").addEventListener("click", () => {
            const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            gradient.addColorStop(0, "#1b4d3e");
            gradient.addColorStop(0.5, colorPicker.value);
            gradient.addColorStop(1, "#c29b38");
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        });

        // Funcionalidade C: Limpar toda a área do canvas
        document.getElementById("btn-clear-canvas").addEventListener("click", () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        });
    }

    // --- 2. API DE GEOLOCALIZAÇÃO ---
    const btnGeo = document.getElementById("btn-geo");
    const geoOutput = document.getElementById("geo-output");

    if (btnGeo) {
        btnGeo.addEventListener("click", () => {
            if (!navigator.geolocation) {
                geoOutput.textContent = "A geolocalização não é suportada pelo seu navegador.";
                return;
            }

            geoOutput.textContent = "Localizando dispositivo...";

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude.toFixed(6);
                    const lon = position.coords.longitude.toFixed(6);
                    const acc = position.coords.accuracy.toFixed(1);
                    geoOutput.innerHTML = `<strong>Latitude:</strong> ${lat}º | <strong>Longitude:</strong> ${lon}º <br> (Precisão: aprox. ${acc} metros)`;
                },
                (error) => {
                    // Tratamento específico do erro de permissão negada exigido
                    if (error.code === error.PERMISSION_DENIED) {
                        geoOutput.innerHTML = "<span style='color:var(--clr-error); font-weight:bold;'>Erro: Permissão de acesso à localização rejeitada pelo usuário.</span>";
                    } else {
                        geoOutput.innerHTML = "<span style='color:var(--clr-error);'>Erro ao capturar localização: " + error.message + "</span>";
                    }
                }
            );
        });
    }

    // --- 3. WEB STORAGE API (localStorage) ---
    const storageInput = document.getElementById("storage-input");
    const storageOutput = document.getElementById("storage-output");
    const btnSaveStorage = document.getElementById("btn-save-storage");
    const btnClearStorage = document.getElementById("btn-clear-storage");

    if (storageInput) {
        // Função para carregar e exibir valor persistido imediatamente ao abrir
        const loadStoredValue = () => {
            const savedValue = localStorage.getItem("techportal_user_data");
            if (savedValue) {
                storageOutput.innerHTML = `Dado guardado: <span style="color:#2c7a60;">${savedValue}</span>`;
            } else {
                storageOutput.textContent = "Dado guardado: Nenhum";
            }
        };

        loadStoredValue(); // Executa ao iniciar a página

        // Grava valor
        btnSaveStorage.addEventListener("click", () => {
            const val = storageInput.value.trim();
            if (val !== "") {
                localStorage.setItem("techportal_user_data", val);
                loadStoredValue();
                storageInput.value = "";
            }
        });

        // Elimina valor do storage
        btnClearStorage.addEventListener("click", () => {
            localStorage.removeItem("techportal_user_data");
            loadStoredValue();
        });
    }

    // --- 4. DRAG & DROP API ---
    const dragItem = document.getElementById("drag-item");
    const dropTarget = document.getElementById("drop-target");

    if (dragItem && dropTarget) {
        // Início do arrasto
        dragItem.addEventListener("dragstart", (e) => {
            e.dataTransfer.setData("text/plain", e.target.id);
        });

        // Elemento sendo arrastado sobre a área de destino
        dropTarget.addEventListener("dragover", (e) => {
            e.preventDefault(); // Necessário para permitir o drop
            dropTarget.classList.add("dragover"); // Feedback visual positivo
        });

        // Elemento sai da área de destino sem soltar
        dropTarget.addEventListener("dragleave", () => {
            dropTarget.classList.remove("dragover");
        });

        // Soltura do elemento (Drop)
        dropTarget.addEventListener("drop", (e) => {
            e.preventDefault();
            dropTarget.classList.remove("dragover");
            const id = e.dataTransfer.getData("text/plain");
            const draggedElement = document.getElementById(id);
            
            // Insere o elemento arrastado dentro do container de destino
            dropTarget.textContent = ""; // Limpa texto informativo padrão
            dropTarget.appendChild(draggedElement);
            draggedElement.style.cursor = "default";
            draggedElement.setAttribute("draggable", "false");
            dropTarget.style.borderStyle = "solid";
        });
    }

    // --- 5. CLIPBOARD API ---
    const btnCopy = document.getElementById("btn-copy");
    const codeToCopy = document.getElementById("code-to-copy");
    const clipToast = document.getElementById("clip-toast");

    if (btnCopy && codeToCopy) {
        btnCopy.addEventListener("click", () => {
            const text = codeToCopy.textContent;
            
            // Chamada assíncrona moderna do Clipboard do navegador
            navigator.clipboard.writeText(text)
                .then(() => {
                    clipToast.style.display = "inline"; // Exibe mensagem de sucesso
                    setTimeout(() => {
                        clipToast.style.display = "none";
                    }, 2500);
                })
                .catch(err => {
                    console.error("Falha ao copiar texto: ", err);
                });
        });
    }
});

// ==========================================================================
// ETAPA 4 - LÓGICA EXCLUSIVA E REUSO DO SHOWCASE
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    // Verifica se estamos na página de showcase antes de rodar os scripts
    const miniForm = document.getElementById("sc-mini-form");
    if (!miniForm) return;

    // --- 1. VALIDAÇÃO INLINE DO MINI FORMULÁRIO ---
    miniForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nomeInput = document.getElementById("sc-nome");
        const erroSpan = document.getElementById("sc-error-nome");
        
        if (nomeInput.value.trim().length < 3) {
            erroSpan.textContent = "Erro: Nome curto demais.";
            nomeInput.style.borderColor = "var(--clr-error)";
        } else {
            erroSpan.textContent = "✓ Válido!";
            erroSpan.style.color = "var(--clr-success)";
            nomeInput.style.borderColor = "var(--clr-success)";
        }
    });

    // --- 2. MANIPULAÇÃO DE DESENHO LIVRE EM CANVAS ---
    const canvasFree = document.getElementById("canvas-free");
    const ctxFree = canvasFree.getContext("2d");
    let isDrawing = false;

    // Configurações dinâmicas de traço
    const paintColor = document.getElementById("sc-paint-color");
    const paintWidth = document.getElementById("sc-paint-width");

    canvasFree.addEventListener("mousedown", (e) => {
        isDrawing = true;
        ctxFree.beginPath();
        // Ajusta coordenadas locais para evitar desvios de renderização
        const rect = canvasFree.getBoundingClientRect();
        ctxFree.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    });

    canvasFree.addEventListener("mousemove", (e) => {
        if (!isDrawing) return;
        const rect = canvasFree.getBoundingClientRect();
        ctxFree.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctxFree.strokeStyle = paintColor.value;
        ctxFree.lineWidth = paintWidth.value;
        ctxFree.lineCap = "round";
        ctxFree.stroke();
    });

    const stopDrawing = () => { isDrawing = false; ctxFree.closePath(); };
    canvasFree.addEventListener("mouseup", stopDrawing);
    canvasFree.addEventListener("mouseleave", stopDrawing);

    document.getElementById("sc-clear-free").addEventListener("click", () => {
        ctxFree.clearRect(0, 0, canvasFree.width, canvasFree.height);
    });

    // --- 3. LISTAGEM COMPLETA DE STORAGE (LOCAL & SESSION) ---
    const storageRender = document.getElementById("sc-storage-render");
    
    function renderStorageKeys() {
        storageRender.innerHTML = "";
        let hasKeys = false;

        // Injeta uma chave na SessionStorage apenas para exibição didática paralela
        sessionStorage.setItem("session_token_showcase", "xyz123");

        let content = "<strong>Local Storage:</strong><br>";
        for (let i = 0; i < localStorage.length; i++) {
            content += `• ${localStorage.key(i)}<br>`;
            hasKeys = true;
        }

        content += "<br><strong>Session Storage:</strong><br>";
        for (let j = 0; j < sessionStorage.length; j++) {
            content += `• ${sessionStorage.key(j)}<br>`;
            hasKeys = true;
        }

        storageRender.innerHTML = hasKeys ? content : "Nenhuma chave guardada.";
    }

    document.getElementById("btn-sc-storage-add").addEventListener("click", () => {
        localStorage.setItem("showcase_last_click", new Date().toLocaleTimeString());
        renderStorageKeys();
    });
    renderStorageKeys();

    // --- 4. REUSO DA GEOLOCALIZAÇÃO ---
    document.getElementById("btn-sc-geo").addEventListener("click", () => {
        const out = document.getElementById("sc-geo-text");
        out.textContent = "Obtendo hardware...";
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                out.innerHTML = `Lat: ${pos.coords.latitude.toFixed(4)}<br>Lon: ${pos.coords.longitude.toFixed(4)}`;
            },
            (err) => { out.textContent = "Acesso Rejeitado."; }
        );
    });

    // --- 5. REUSO DO DRAG AND DROP ---
    const dragEl = document.getElementById("sc-drag-element");
    const dropZn = document.getElementById("sc-drop-zone");

    dragEl.addEventListener("dragstart", (e) => e.dataTransfer.setData("text", e.target.id));
    dropZn.addEventListener("dragover", (e) => { e.preventDefault(); dropZn.style.background = "#eee"; });
    dropZn.addEventListener("drop", (e) => {
        e.preventDefault();
        const id = e.dataTransfer.getData("text");
        dropZn.appendChild(document.getElementById(id));
        dropZn.style.background = "rgba(44, 122, 96, 0.1)";
    });

    // --- 6. REUSO DO CLIPBOARD ---
    document.getElementById("btn-sc-copy").addEventListener("click", () => {
        const text = document.getElementById("sc-clip-text").value;
        navigator.clipboard.writeText(text);
        alert("Copiado com sucesso!");
    });

    // --- 7. MODAL DIALOG NATIVO (<dialog>) ---
    const dialog = document.getElementById("sc-dialog");
    document.getElementById("btn-open-dialog").addEventListener("click", () => {
        dialog.showModal(); // Abre em modo modal bloqueante nativo
    });
    document.getElementById("btn-close-dialog").addEventListener("click", () => {
        dialog.close(); // Fecha programaticamente via API nativa
    });
});