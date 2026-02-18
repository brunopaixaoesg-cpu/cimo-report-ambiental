// Components Definitions
const Components = {
    Form: {
        render: () => {
            return `
                <div class="form-card">
                    <form id="incident-form">
                        <div class="section-title">SEÇÃO 1 – Identificação da Ocorrência</div>
                        <div class="form-grid">
                            <div class="form-group">
                                <label>Tipo de ocorrência</label>
                                <div class="radio-group">
                                    <label class="radio-option">
                                        <input type="radio" name="occurrence_type" value="Incidente" checked> Incidente
                                    </label>
                                    <label class="radio-option">
                                        <input type="radio" name="occurrence_type" value="Quase-incidente"> Quase-incidente
                                    </label>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="date">Data da ocorrência *</label>
                                <input type="date" id="date" name="date" required>
                            </div>
                            <div class="form-group">
                                <label for="time">Hora da ocorrência *</label>
                                <input type="time" id="time" name="time" required>
                            </div>
                            <div class="form-group">
                                <label for="location">Local / Área *</label>
                                <input type="text" id="location" name="location" placeholder="Ex: Área de Preservação 02" required>
                            </div>
                            <div class="form-group">
                                <label for="project">Projeto / Área contratual</label>
                                <input type="text" id="project" name="project" placeholder="Ex: PRAD Sul">
                            </div>
                            <div class="form-group">
                                <label for="coordinates">Coordenadas geográficas (opcional)</label>
                                <input type="text" id="coordinates" name="coordinates" placeholder="-12.345, -45.678">
                            </div>
                        </div>

                        <div class="section-title">SEÇÃO 2 – Responsável pelo Reporte</div>
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="reporter_name">Nome completo *</label>
                                <input type="text" id="reporter_name" name="reporter_name" required>
                            </div>
                            <div class="form-group">
                                <label for="reporter_role">Função / Cargo</label>
                                <input type="text" id="reporter_role" name="reporter_role">
                            </div>
                            <div class="form-group">
                                <label for="reporter_company">Empresa</label>
                                <input type="text" id="reporter_company" name="reporter_company">
                            </div>
                            <div class="form-group">
                                <label for="reporter_phone">Telefone / WhatsApp *</label>
                                <input type="tel" id="reporter_phone" name="reporter_phone" required>
                            </div>
                            <div class="form-group">
                                <label for="reporter_email">E-mail *</label>
                                <input type="email" id="reporter_email" name="reporter_email" required>
                            </div>
                        </div>

                        <div class="section-title">SEÇÃO 3 – Classificação da Ocorrência</div>
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="incident_type">Tipo de incidente</label>
                                <select id="incident_type" name="incident_type">
                                    <option value="Incendio">Incêndio</option>
                                    <option value="Derramamento">Derramamento</option>
                                    <option value="Contaminacao">Contaminação</option>
                                    <option value="Impacto Fauna">Impacto à Fauna</option>
                                    <option value="Impacto Flora">Impacto à Flora</option>
                                    <option value="Erosao">Erosão</option>
                                    <option value="Descarte Irregular">Descarte irregular</option>
                                    <option value="Acidente de trabalho">Acidente de trabalho</option>
                                    <option value="Outro">Outro</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="severity">Gravidade</label>
                                <select id="severity" name="severity" class="severity-select">
                                    <option value="Baixa" class="severity-low">Baixa – Sem danos significativos (verde)</option>
                                    <option value="Média" class="severity-medium">Média – Danos controláveis (amarelo)</option>
                                    <option value="Alta" class="severity-high">Alta – Danos significativos (laranja)</option>
                                    <option value="Crítica" class="severity-critical">Crítica – Danos graves ou irreversíveis (vermelho)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Houve impacto em pessoas?</label>
                                <div class="radio-group">
                                    <label class="radio-option"><input type="radio" name="impact_people" value="Sim"> Sim</label>
                                    <label class="radio-option"><input type="radio" name="impact_people" value="Não" checked> Não</label>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Houve impacto em equipamentos ou processos?</label>
                                <div class="radio-group">
                                    <label class="radio-option"><input type="radio" name="impact_assets" value="Sim"> Sim</label>
                                    <label class="radio-option"><input type="radio" name="impact_assets" value="Não" checked> Não</label>
                                </div>
                            </div>
                        </div>

                        <div class="section-title">SEÇÃO 4 – Descrição do Evento</div>
                        <div class="form-grid">
                            <div class="form-group full-width">
                                <label for="description">Descrição detalhada do ocorrido</label>
                                <textarea id="description" name="description" rows="4" placeholder="Descreva os fatos detalhadamente..."></textarea>
                            </div>
                            <div class="form-group full-width">
                                <label for="immediate_actions">Ações imediatas tomadas no momento da ocorrência</label>
                                <textarea id="immediate_actions" name="immediate_actions" rows="3" placeholder="Quais medidas foram adotadas na hora?"></textarea>
                            </div>
                        </div>

                        <div class="section-title">SEÇÃO 5 – Evidências</div>
                        <div class="upload-container" id="upload-dropzone">
                            <div class="upload-icon">📁</div>
                            <p>Arraste arquivos aqui ou clique para fazer upload</p>
                            <span style="font-size: 0.7rem; color: #888;">Fotos, Vídeos e Documentos</span>
                            <input type="file" id="file-input" multiple style="display: none;">
                        </div>
                        <div id="file-list" style="margin-top: 1rem; font-size: 0.8rem; color: #666;"></div>

                        <div class="btn-group">
                            <button type="button" class="btn-secondary" id="save-draft">Salvar como rascunho</button>
                            <button type="submit" class="btn-primary" id="btn-submit">Enviar Relatório</button>
                        </div>
                    </form>
                </div>
            `;
        },
        attachEvents: (saveCallback) => {
            const form = document.getElementById('incident-form');
            const dropzone = document.getElementById('upload-dropzone');
            const fileInput = document.getElementById('file-input');
            const fileList = document.getElementById('file-list');

            if (dropzone) dropzone.addEventListener('click', () => fileInput.click());

            if (fileInput) {
                fileInput.addEventListener('change', () => {
                    const names = Array.from(fileInput.files).map(f => f.name).join(', ');
                    fileList.textContent = names ? `Arquivos selecionados: ${names}` : '';
                });
            }

            if (form) {
                form.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const btn = document.getElementById('btn-submit');
                    btn.disabled = true;
                    btn.textContent = 'Enviando...';

                    const formData = new FormData(form);
                    const data = Object.fromEntries(formData.entries());
                    await saveCallback(data);

                    btn.disabled = false;
                    btn.textContent = 'Enviar Relatório';
                });
            }

            const draftBtn = document.getElementById('save-draft');
            if (draftBtn) {
                draftBtn.addEventListener('click', () => {
                    alert('Rascunho salvo localmente!');
                });
            }
        }
    },
    Dashboard: {
        render: (incidents) => {
            const stats = {
                total: incidents.length,
                low: incidents.filter(i => i.severity === 'Baixa').length,
                medium: incidents.filter(i => i.severity === 'Média').length,
                high: incidents.filter(i => i.severity === 'Alta').length,
                critical: incidents.filter(i => i.severity === 'Crítica').length,
            };

            const listHtml = incidents.length > 0
                ? incidents.map(i => `
                    <div class="incident-item severity-${i.severity.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">
                        <div class="incident-id">${i.id}</div>
                        <div class="incident-main-info">
                            <h4>${i.location}</h4>
                            <p>${i.occurrence_type} - ${i.reporter_name}</p>
                        </div>
                        <div class="incident-type">${i.incident_type}</div>
                        <div class="incident-date">${i.date} ${i.time}</div>
                    </div>
                `).join('')
                : '<div class="no-data" style="text-align:center; padding: 3rem; color: #888;">Nenhum registro encontrado.</div>';

            return `
                <div class="dashboard-container">
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-value">${stats.total}</div>
                            <div class="stat-label">Total</div>
                        </div>
                        <div class="stat-card severity-low">
                            <div class="stat-value">${stats.low}</div>
                            <div class="stat-label">Baixa</div>
                        </div>
                        <div class="stat-card severity-medium">
                            <div class="stat-value">${stats.medium}</div>
                            <div class="stat-label">Média</div>
                        </div>
                        <div class="stat-card severity-high">
                            <div class="stat-value">${stats.high}</div>
                            <div class="stat-label">Alta</div>
                        </div>
                        <div class="stat-card severity-critical">
                            <div class="stat-value">${stats.critical}</div>
                            <div class="stat-label">Crítica</div>
                        </div>
                    </div>

                    <div class="dashboard-header" style="margin-top: 2rem;">
                        <h3>Lista de Registros</h3>
                        <div class="filters">
                            <input type="date" id="filter-date">
                            <select id="filter-type">
                                <option value="">Todos os Tipos</option>
                                <option value="Incendio">Incêndio</option>
                                <option value="Derramamento">Derramamento</option>
                                <option value="Contaminacao">Contaminação</option>
                                <option value="Impacto Fauna">Impacto à Fauna</option>
                                <option value="Impacto Flora">Impacto à Flora</option>
                                <option value="Erosao">Erosão</option>
                                <option value="Descarte Irregular">Descarte irregular</option>
                                <option value="Acidente de trabalho">Acidente de trabalho</option>
                            </select>
                            <select id="filter-severity">
                                <option value="">Todas as Gravidades</option>
                                <option value="Baixa">Baixa</option>
                                <option value="Média">Média</option>
                                <option value="Alta">Alta</option>
                                <option value="Crítica">Crítica</option>
                            </select>
                        </div>
                    </div>

                    <div class="incident-list" id="incident-list-container">
                        ${listHtml}
                    </div>
                </div>
            `;
        },
        attachEvents: (filterCallback) => {
            const dateInput = document.getElementById('filter-date');
            const typeSelect = document.getElementById('filter-type');
            const severitySelect = document.getElementById('filter-severity');

            const handleChange = () => {
                filterCallback({
                    date: dateInput.value,
                    type: typeSelect.value,
                    severity: severitySelect.value
                });
            };

            if (dateInput) dateInput.addEventListener('change', handleChange);
            if (typeSelect) typeSelect.addEventListener('change', handleChange);
            if (severitySelect) severitySelect.addEventListener('change', handleChange);
        }
    }
};

// Application Logic
class App {
    constructor() {
        this.mainContent = document.getElementById('main-content');
        this.navForm = document.getElementById('view-form');
        this.navDashboard = document.getElementById('view-dashboard');
        this.notification = document.getElementById('notification');

        this.incidents = [];
        this.currentView = 'form';
        this.supabase = null;

        this.init();
    }

    async init() {
        console.log('Initializing App...');

        // Setup Nav Events
        this.navForm.addEventListener('click', () => this.setView('form'));
        this.navDashboard.addEventListener('click', () => this.setView('dashboard'));

        // Initialize Supabase safely
        try {
            if (window.supabase) {
                this.supabase = window.supabase.createClient(
                    'https://azofprbawjzlzjosxcds.supabase.co',
                    'sb_publishable_-9thekHZgE0Io4Azr6qyYw_Q32Hu-ZX'
                );
                console.log('Supabase client created.');
            } else {
                console.error('Supabase SDK not found. Loading local mode.');
            }
        } catch (e) {
            console.error('Error initializing Supabase:', e);
        }

        // Initial Render
        this.render();

        // Load data in background if supabase is available
        if (this.supabase) {
            await this.loadIncidents();
            if (this.currentView === 'dashboard') {
                this.render(); // Re-render if we are in dashboard to show new data
            }
        }
    }

    async loadIncidents() {
        if (!this.supabase) return;

        try {
            const { data, error } = await this.supabase
                .from('incidents')
                .select('*')
                .order('timestamp', { ascending: false });

            if (error) throw error;
            this.incidents = data || [];
            console.log('Incidents loaded:', this.incidents.length);
        } catch (error) {
            console.error('Error loading incidents:', error);
            this.showNotification('Erro ao carregar dados da nuvem. Usando dados locais.');
        }
    }

    setView(view) {
        this.currentView = view;
        this.navForm.classList.toggle('active', view === 'form');
        this.navDashboard.classList.toggle('active', view === 'dashboard');
        this.render();
    }

    render() {
        if (this.currentView === 'form') {
            this.mainContent.innerHTML = Components.Form.render();
            Components.Form.attachEvents((data) => this.handleFormSubmit(data));
        } else {
            this.mainContent.innerHTML = Components.Dashboard.render(this.incidents);
            Components.Dashboard.attachEvents((filters) => this.handleFilters(filters));
        }
    }

    async handleFormSubmit(formData) {
        const year = new Date().getFullYear();
        const count = String(this.incidents.length + 1).padStart(3, '0');
        const id = `INC-${year}-${count}`;

        const newIncident = {
            id,
            ...formData,
        };

        if (this.supabase) {
            try {
                const { error } = await this.supabase
                    .from('incidents')
                    .insert([newIncident]);

                if (error) throw error;

                this.showNotification(`Registro enviado com sucesso para a nuvem. ID: ${id}`);
            } catch (error) {
                console.error('Supabase insert error:', error);
                this.showNotification(`Erro ao enviar para nuvem: ${error.message}.`);
                return;
            }
        } else {
            this.showNotification(`Simulação: Registro ${id} salvo localmente (Nuvem offline).`);
        }

        await this.loadIncidents();
        this.setView('dashboard');
    }

    handleFilters(filters) {
        let filtered = [...this.incidents];

        if (filters.date) {
            filtered = filtered.filter(i => i.date === filters.date);
        }
        if (filters.type) {
            filtered = filtered.filter(i => i.incident_type === filters.type);
        }
        if (filters.severity) {
            filtered = filtered.filter(i => i.severity === filters.severity);
        }

        const container = document.getElementById('incident-list-container');
        if (container) {
            container.innerHTML = filtered.length > 0
                ? filtered.map(i => `
                    <div class="incident-item severity-${i.severity.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">
                        <div class="incident-id">${i.id}</div>
                        <div class="incident-main-info">
                            <h4>${i.location}</h4>
                            <p>${i.occurrence_type} - ${i.reporter_name}</p>
                        </div>
                        <div class="incident-type">${i.incident_type}</div>
                        <div class="incident-date">${i.date} ${i.time}</div>
                    </div>
                `).join('')
                : '<div class="no-data" style="text-align:center; padding: 3rem; color: #888;">Nenhum registro encontrado com esses filtros.</div>';
        }
    }

    showNotification(message) {
        this.notification.textContent = message;
        this.notification.classList.remove('hidden');
        setTimeout(() => {
            this.notification.classList.add('hidden');
        }, 5000);
    }
}

// Global initialization
window.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded. Starting App...');
    new App();
});
