// windows_app/src/renderer/components/llm-manager.js
const { ipcRenderer } = require('electron');

document.addEventListener('DOMContentLoaded', () => {
    console.log('LLM Manager script loaded');

    // --- ELEMENTOS DEL DOM ---
    const providerItems = document.querySelectorAll('.provider-item');
    const tabItems = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    const refreshBtn = document.getElementById('refreshBtn');
    const saveBtn = document.getElementById('saveBtn');
    const validateApiKeyBtn = document.getElementById('validateApiKeyBtn');
    const apiKeyInput = document.getElementById('apiKey');
    const validationResultDiv = document.getElementById('validationResult');
    const modelsListContainer = document.querySelector('.models-list');
    const providerHeaderName = document.querySelector('.provider-main-name');
    const providerHeaderDesc = document.querySelector('.provider-main-description');
    const providerHeaderIcon = document.querySelector('.provider-main-icon');
    const defaultModelSelect = document.getElementById('modelName');
    const temperatureSlider = document.getElementById('temperature');
    const temperatureValue = document.getElementById('temperatureValue');
    const enableAdvancedSettingsToggle = document.getElementById('enableAdvancedSettings');
    const customModelNameInput = document.getElementById('customModelNameInput');
    const addCustomModelBtn = document.getElementById('addCustomModelBtn');
    const advancedSettingInputs = [
        temperatureSlider,
        document.getElementById('maxTokens'),
        document.getElementById('timeout'),
        document.getElementById('retryOnError'),
        document.getElementById('fallbackModels')
    ];

    // --- DATOS (Simulación) ---
    const llmData = {
        google: {
            name: 'Google Gemini',
            description: 'Modelos de lenguaje multimodal de próxima generación de Google.',
            iconClass: 'provider-google',
            iconLetter: 'G',
            models: [
                { name: 'gemini-2.5-pro', version: 'v2.5', description: 'El modelo más avanzado para razonamiento complejo y tareas de desarrollo.', capabilities: ['Multimodal', 'Razonamiento', 'Codificación', 'Análisis'], cost: '₡0.010/1K tokens' },
                { name: 'gemini-2.5-flash', version: 'v2.5', description: 'Versión rápida y eficiente, ideal para tareas que requieren baja latencia.', capabilities: ['Rápido', 'Eficiente', 'Bajo costo'], cost: '₡0.0005/1K tokens' }
            ]
        },
        openai: {
            name: 'OpenAI',
            description: 'Modelos de la familia GPT, pioneros en la generación de lenguaje natural.',
            iconClass: 'provider-openai',
            iconLetter: 'O',
            models: [
                { name: 'gpt-4o', version: '2024-05-13', description: 'El modelo más reciente y avanzado de OpenAI, con capacidades multimodales.', capabilities: ['Multimodal', 'Visión', 'Avanzado'], cost: '₡0.005/1K tokens' },
                { name: 'gpt-4-turbo', version: '2024-04-09', description: 'Modelo optimizado para rendimiento y velocidad.', capabilities: ['Rápido', 'Codificación', 'Conocimiento Extenso'], cost: '₡0.01/1K tokens' },
                { name: 'gpt-3.5-turbo', version: '2024-02-15', description: 'Modelo rápido y económico para tareas generales.', capabilities: ['Rápido', 'Económico', 'General'], cost: '₡0.0005/1K tokens' }
            ]
        },
        anthropic: {
            name: 'Anthropic Claude',
            description: 'Modelos enfocados en la seguridad y el diálogo constitucional.',
            iconClass: 'provider-anthropic',
            iconLetter: 'A',
            models: [
                { name: 'claude-3-opus', version: '2024-02-29', description: 'El modelo más potente para tareas complejas y análisis profundo.', capabilities: ['Razonamiento Superior', 'Visión', 'Largo Contexto'], cost: '₡0.015/1K tokens' },
                { name: 'claude-3-sonnet', version: '2024-02-29', description: 'Balance ideal entre inteligencia y velocidad para cargas de trabajo empresariales.', capabilities: ['Balanceado', 'Empresarial', 'Rápido'], cost: '₡0.003/1K tokens' },
                { name: 'claude-3-haiku', version: '2024-03-07', description: 'El modelo más rápido y compacto para respuestas casi instantáneas.', capabilities: ['Instantáneo', 'Compacto', 'Económico'], cost: '₡0.00025/1K tokens' }
            ]
        },
        alibaba: {
            name: 'Alibaba Qwen',
            description: 'Modelos de lenguaje avanzados desarrollados por Alibaba Cloud.',
            iconClass: 'provider-alibaba',
            iconLetter: 'Q',
            models: [
                { name: 'qwen3-coder-plus', version: '2024-05-10', description: 'Modelo insignia con capacidades de lenguaje y codificación de alto nivel.', capabilities: ['Codificación', 'Multilingüe', 'Potente'], cost: 'Variable' }
            ]
        },
        openrouter: {
            name: 'OpenRouter',
            description: 'Acceso unificado a una gran variedad de modelos de código abierto y comerciales.',
            iconClass: 'provider-openrouter',
            iconLetter: 'R',
            models: [
                { name: 'mistralai/mixtral-8x7b', version: 'Instruct', description: 'Modelo de mezcla de expertos de alto rendimiento.', capabilities: ['Código Abierto', 'Rápido', 'Eficiente'], cost: '₡0.00027/1K tokens' },
                { name: 'google/gemma-7b-it', version: 'Instruct', description: 'Modelo de Google optimizado para instrucciones.', capabilities: ['Código Abierto', 'Google', 'Versátil'], cost: '₡0.0001/1K tokens' },
                { name: 'meta-llama/llama-3-70b', version: 'Instruct', description: 'Modelo de Meta de última generación con capacidades mejoradas.', capabilities: ['Código Abierto', 'Potente', 'Meta'], cost: '₡0.0007/1K tokens' }
            ]
        }
    };

    let selectedProvider = 'google';
    let selectedModel = 'gemini-2.5-pro';
    let envConfig = {}; // Para almacenar la configuración cargada del .env

    // --- FUNCIONES ---

    // Inicialización
    async function init() {
        await loadEnvConfig();
        setupEventListeners();
        const defaultProvider = envConfig.DEFAULT_LLM_PROVIDER || 'google';
        switchProvider(defaultProvider);
        switchTab('configuration');
    }

    // Cargar configuración desde el backend
    async function loadEnvConfig() {
        try {
            const result = await ipcRenderer.invoke('get-env-config');
            if (result.success) {
                envConfig = result.config;
            } else {
                console.error('Error cargando .env:', result.error);
            }
        } catch (error) {
            console.error('Error fatal cargando .env:', error);
        }
    }

    // Configurar todos los event listeners
    function setupEventListeners() {
        providerItems.forEach(item => {
            item.addEventListener('click', () => switchProvider(item.dataset.provider));
        });

        tabItems.forEach(item => {
            item.addEventListener('click', () => switchTab(item.dataset.tab));
        });

        refreshBtn.addEventListener('click', refreshData);
        saveBtn.addEventListener('click', saveConfiguration);
        validateApiKeyBtn.addEventListener('click', validateApiKey);

        temperatureSlider.addEventListener('input', (e) => {
            temperatureValue.textContent = e.target.value;
        });

        enableAdvancedSettingsToggle.addEventListener('change', (e) => {
            toggleAdvancedSettings(e.target.checked);
        });

        addCustomModelBtn.addEventListener('click', addCustomModel);
    }

    // Activar/Desactivar configuración avanzada
    function toggleAdvancedSettings(isEnabled) {
        advancedSettingInputs.forEach(input => {
            input.disabled = !isEnabled;
        });
    }

    // Añadir un modelo personalizado
    function addCustomModel() {
        const modelName = customModelNameInput.value.trim();
        if (!modelName) {
            alert('Por favor, ingresa un nombre para el modelo personalizado.');
            return;
        }

        const providerData = llmData[selectedProvider];
        if (providerData) {
            // Verificar si el modelo ya existe
            if (providerData.models.some(m => m.name === modelName)) {
                alert('Este nombre de modelo ya existe para este proveedor.');
                return;
            }

            // Añadir el nuevo modelo a la estructura de datos
            providerData.models.push({
                name: modelName,
                version: 'Custom',
                description: 'Modelo agregado manualmente por el usuario.',
                capabilities: ['Personalizado'],
                cost: 'N/A'
            });

            // Volver a renderizar la pestaña de modelos para que aparezca el nuevo
            renderModelsTab(providerData);
            customModelNameInput.value = ''; // Limpiar el input
            alert(`Modelo '${modelName}' agregado exitosamente al proveedor ${providerData.name}.`);
        } else {
            alert('Error: No hay un proveedor seleccionado para agregar el modelo.');
        }
    }

    // Cambiar de proveedor
    function switchProvider(providerId) {
        selectedProvider = providerId;

        // Actualizar sidebar
        providerItems.forEach(item => {
            item.classList.toggle('active', item.dataset.provider === providerId);
        });

        // Actualizar contenido
        const providerData = llmData[providerId];
        if (providerData) {
            providerHeaderName.textContent = providerData.name;
            providerHeaderDesc.textContent = providerData.description;
            providerHeaderIcon.className = `provider-main-icon ${providerData.iconClass}`;
            providerHeaderIcon.textContent = providerData.iconLetter;

            // Rellenar la clave de API desde la configuración cargada
            const apiKeyMap = {
                google: 'GEMINI_API_KEY',
                openai: 'OPENAI_API_KEY',
                anthropic: 'ANTHROPIC_API_KEY',
                alibaba: 'ALIBABA_API_KEY',
                openrouter: 'OPENROUTER_API_KEY'
            };
            const apiKeyName = apiKeyMap[providerId];
            apiKeyInput.value = envConfig[apiKeyName] || '';

            // Renderizar el contenido de la pestaña activa
            renderCurrentTab();
        }
    }

    // Cambiar de pestaña
    function switchTab(tabId) {
        // Actualizar clases activas en pestañas
        tabItems.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabId);
        });

        // Mostrar el contenido de la pestaña seleccionada
        tabContents.forEach(content => {
            content.style.display = content.id === `${tabId}-tab` ? 'block' : 'none';
        });

        renderCurrentTab();
    }

    // Renderizar contenido de la pestaña actual
    function renderCurrentTab() {
        const activeTab = document.querySelector('.tab.active').dataset.tab;
        const providerData = llmData[selectedProvider];

        if (!providerData) return;

        switch (activeTab) {
            case 'configuration':
                renderConfigurationTab(providerData);
                break;
            case 'models':
                renderModelsTab(providerData);
                break;
            case 'agents':
                // Lógica para renderizar la pestaña de agentes si es necesario
                break;
        }
    }

    // Renderizar pestaña de configuración
    function renderConfigurationTab(providerData) {
        // Limpiar y poblar el select de modelos por defecto
        defaultModelSelect.innerHTML = '';
        providerData.models.forEach(model => {
            const option = document.createElement('option');
            option.value = model.name;
            option.textContent = model.name;
            if (model.name === selectedModel) {
                option.selected = true;
            }
            defaultModelSelect.appendChild(option);
        });
        apiKeyInput.value = ''; // Limpiar campo de API key
        validationResultDiv.style.display = 'none';
    }

    // Renderizar pestaña de modelos
    function renderModelsTab(providerData) {
        modelsListContainer.innerHTML = ''; // Limpiar lista
        providerData.models.forEach(model => {
            const isSelected = model.name === selectedModel;
            const card = document.createElement('div');
            card.className = `model-card ${isSelected ? 'selected' : ''}`;
            card.innerHTML = `
                <div class="model-header">
                    <div class="model-name">${model.name}</div>
                    <div class="model-version">${model.version}</div>
                </div>
                <div class="model-description">${model.description}</div>
                <div class="model-capabilities">
                    ${model.capabilities.map(cap => `<div class="capability-tag">${cap}</div>`).join('')}
                </div>
                <div class="model-actions">
                    <div class="model-cost">${model.cost}</div>
                    <button class="btn-select ${isSelected ? 'selected' : ''}" data-model-name="${model.name}">
                        ${isSelected ? '✅ Seleccionado' : 'Seleccionar'}
                    </button>
                </div>
            `;
            modelsListContainer.appendChild(card);
        });

        // Añadir event listeners a los nuevos botones
        document.querySelectorAll('.btn-select').forEach(button => {
            button.addEventListener('click', (e) => {
                const modelName = e.target.dataset.modelName;
                selectedModel = modelName;
                renderModelsTab(providerData); // Volver a renderizar para actualizar el estado
                // También actualizamos la configuración por si el usuario vuelve a esa pestaña
                renderConfigurationTab(providerData);
            });
        });
    }

    // Simular validación de API
    function validateApiKey() {
        const key = apiKeyInput.value;
        if (!key) {
            showValidationResult('error', '❌ Por favor, ingresa una clave de API.');
            return;
        }

        showValidationResult('loading', 'Verificando clave de API...');

        setTimeout(() => {
            // Simulación de éxito/error
            if (key.length > 10 && (key.startsWith('sk-') || key.startsWith('AIza'))) {
                showValidationResult('success', '✅ Clave de API validada exitosamente.');
            } else {
                showValidationResult('error', '❌ La clave de API parece inválida. Por favor, verifícala.');
            }
        }, 1500);
    }

    // Mostrar resultado de la validación
    function showValidationResult(type, message) {
        validationResultDiv.style.display = 'block';
        validationResultDiv.className = `validation-result validation-${type}`;
        validationResultDiv.textContent = message;
    }

    // Simular guardado de configuración
    async function saveConfiguration() {
        saveBtn.textContent = 'Guardando...';
        saveBtn.disabled = true;

        const configToSave = {
            provider: selectedProvider,
            model: selectedModel,
            apiKey: apiKeyInput.value.trim() // Añadir la clave de API
        };

        // No guardar si la clave está vacía, a menos que el usuario lo quiera
        if (!configToSave.apiKey) {
            console.log('No se proporcionó clave de API para guardar.');
        }

        try {
            const result = await ipcRenderer.invoke('save-env-config', configToSave);
            if (result.success) {
                alert(`¡Éxito! La configuración se ha guardado correctamente.\nProveedor por defecto: '${configToSave.provider}'`);
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            console.error('Error al guardar .env:', error);
            alert(`Error al guardar la configuración: ${error.message}`);
        } finally {
            saveBtn.textContent = '💾 Guardar Configuración';
            saveBtn.disabled = false;
        }
    }

    // Simular refresco de datos
    function refreshData() {
        refreshBtn.textContent = 'Refrescando...';
        refreshBtn.disabled = true;

        setTimeout(() => {
            alert('Datos y estado de los modelos actualizados.');
            refreshBtn.textContent = '🔄 Refrescar';
            refreshBtn.disabled = false;
        }, 1000);
    }

    // --- INICIALIZACIÓN ---
    init();
});
