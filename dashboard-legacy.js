
        let activeFileId = null;
        let folders = [];
        let files = [];

        // Reports Tree definitions
        const defaultReportsFolders = [
            { id: "folder-hobus", name: "Tiago Hobus" },
            { id: "folder-nucci", name: "Nucci Antoniolo" },
            { id: "folder-email", name: "EMAIL" },
            { id: "folder-cadore", name: "Dra. Keila Cadore" }
        ];

        const defaultReportsFiles = [
            { id: "endividamento", name: "Relatório de Endividamento", folderId: "folder-hobus", time: "7m" },
            { id: "serasa", name: "Análise de Copy da Serasa", folderId: "folder-email", time: "9m" },
            { id: "hobus", name: "Auditoria Tiago Hobus", folderId: "folder-hobus", time: "1h" },
            { id: "busca_apreensao", name: "Manual de Busca & Apreensão", folderId: "folder-hobus", time: "now" },
            { id: "adgrid", name: "Estratégia Ad Grid 5x6", folderId: "folder-hobus", time: "2d" },
            { id: "dashboardnucci", name: "Auditoria Geral Consolidada", folderId: "folder-nucci", time: "now" },
            { id: "roteiro_hobus", name: "Roteiro de Reunião", folderId: "folder-hobus", time: "now" },
            { id: "keilacadore", name: "Relatório de Campanha (OAB)", folderId: "folder-cadore", time: "now" },
            { id: "mcc_cadore", name: "Dashboard Google Ads MCC", folderId: "folder-cadore", time: "now" }
        ];

        // Sessions Tree definitions
        const defaultSessionsFolders = [
            { id: "folder-ninja", name: "Ferramentas Ninja Pro" }
        ];

        const defaultSessionsFiles = [
            { id: "dashboard_ninja", name: "Painel Ninja Pro", folderId: "folder-ninja", time: "now" }
        ];

        function loadState() {
            // Force reset to apply new split architecture
            if (localStorage.getItem('dashboard_version') !== 'v2') {
                localStorage.removeItem('dashboard_folders');
                localStorage.removeItem('dashboard_files');
                localStorage.removeItem('sessions_folders');
                localStorage.removeItem('sessions_files');
                localStorage.setItem('dashboard_version', 'v2');
            }

            const mode = window.currentSidebarMode || 'reports';
            if (mode === 'sessions') {
                folders = JSON.parse(localStorage.getItem('sessions_folders')) || defaultSessionsFolders;
                files = JSON.parse(localStorage.getItem('sessions_files')) || defaultSessionsFiles;
            } else {
                folders = JSON.parse(localStorage.getItem('dashboard_folders')) || defaultReportsFolders;
                files = JSON.parse(localStorage.getItem('dashboard_files')) || defaultReportsFiles;
            }
        }

        function saveState() {
            const mode = window.currentSidebarMode || 'reports';
            if (mode === 'sessions') {
                localStorage.setItem('sessions_folders', JSON.stringify(folders));
                localStorage.setItem('sessions_files', JSON.stringify(files));
            } else {
                localStorage.setItem('dashboard_folders', JSON.stringify(folders));
                localStorage.setItem('dashboard_files', JSON.stringify(files));
            }
        }

        // Initial load
        loadState();

        // Removed automatic synchronization of default folders/files to allow permanent deletion.

        // Render Tree in Sidebar
        function renderSidebarTree() {
            const mode = window.currentSidebarMode || 'reports';
            const container = document.getElementById('sidebar-tree-container');
            container.innerHTML = '';

            // 1. Render Folders
            folders.forEach(folder => {
                const folderId = folder.id;
                const folderName = folder.name;
                const childFiles = files.filter(f => f.folderId === folderId);
                const isCollapsed = localStorage.getItem(`folder_collapsed_${folderId}`) === 'true';

                // Folder row HTML
                const folderRow = document.createElement('div');
                folderRow.className = `folder-row ${isCollapsed ? 'collapsed' : ''}`;
                
                if (mode === 'reports') {
                    folderRow.onclick = () => toggleFolderCollapse(folderId);
                }

                folderRow.innerHTML = `
                    <div class="folder-info">
                        <!-- Arrow indicator -->
                        <i class="ph ph-caret-down arrow" style="transition: transform 0.2s ease; ${mode === 'sessions' || isCollapsed ? 'transform: rotate(-90deg);' : ''}"></i>
                        <!-- Icon --><i class="ph ${mode === 'sessions' ? 'ph-user' : 'ph-folder'} folder-icon"></i>
                        <span class="folder-name-text" id="foldername-${folderId}">${folderName}</span>
                    </div>
                    <div class="folder-actions" onclick="event.stopPropagation()">
                        <!-- Settings Gear -->
                        <svg onclick="showFolderMenu('${folderId}', event)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2 2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                        <!-- Plus sign -->
                        <svg onclick="showFolderAddMenu('${folderId}', event)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                    </div>
                `;
                container.appendChild(folderRow);

                if (mode === 'reports') {
                // Files block
                const contentsDiv = document.createElement('div');
                contentsDiv.className = `folder-contents ${isCollapsed ? 'collapsed' : ''}`;
                contentsDiv.id = `contents-${folderId}`;

                childFiles.forEach(file => {
                    const isActive = file.id === activeFileId;
                    const fileItem = document.createElement('div');
                    fileItem.className = `nested-file-item ${isActive ? 'active' : ''}`;
                    fileItem.onclick = () => openFile(file.id);

                    fileItem.innerHTML = `
                        <div class="nested-file-left">
                            <!-- Diagonal Arrow icon (matching first screenshot) -->
                            <i class="ph ph-arrow-up-right arrow-icon"></i>
                            <span class="nested-file-title" id="text-${file.id}">${file.name}</span>
                            <input type="text" class="rename-input" id="input-${file.id}" onblur="saveRename('${file.id}')" onkeydown="handleInputKey('${file.id}', event)" onclick="event.stopPropagation()">
                        </div>
                        <div class="nested-file-right" onclick="event.stopPropagation()">
                            <span class="nested-file-time">${file.time || 'now'}</span>
                            <button class="edit-btn" onclick="showFileMenu('${file.id}', event)" title="Configurações">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1.5"></circle><circle cx="12" cy="5" r="1.5"></circle><circle cx="12" cy="19" r="1.5"></circle></svg>
                            </button>
                        </div>
                    `;
                    contentsDiv.appendChild(fileItem);
                });
                
                container.appendChild(contentsDiv);
                }
            });

            // 2. Render root files (outside folders)
            const rootFiles = files.filter(f => f.folderId === null);
            if (rootFiles.length > 0) {
                // Header for root files
                const rootHeading = document.createElement('div');
                rootHeading.className = 'sidebar-section-title';
                rootHeading.style.margin = '14px 0 6px 12px';
                rootHeading.innerText = 'Arquivos Sem Pasta';
                container.appendChild(rootHeading);

                rootFiles.forEach(file => {
                    const isActive = file.id === activeFileId;
                    const fileItem = document.createElement('div');
                    fileItem.className = `nested-file-item ${isActive ? 'active' : ''}`;
                    fileItem.style.marginLeft = '12px';
                    fileItem.onclick = () => openFile(file.id);

                    fileItem.innerHTML = `
                        <div class="nested-file-left">
                            <i class="ph ph-arrow-up-right arrow-icon"></i>
                            <span class="nested-file-title" id="text-${file.id}">${file.name}</span>
                            <input type="text" class="rename-input" id="input-${file.id}" onblur="saveRename('${file.id}')" onkeydown="handleInputKey('${file.id}', event)" onclick="event.stopPropagation()">
                        </div>
                        <div class="nested-file-right" onclick="event.stopPropagation()">
                            <span class="nested-file-time">${file.time || 'now'}</span>
                            <button class="edit-btn" onclick="showFileMenu('${file.id}', event)" title="Configurações">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1.5"></circle><circle cx="12" cy="5" r="1.5"></circle><circle cx="12" cy="19" r="1.5"></circle></svg>
                            </button>
                        </div>
                    `;
                    container.appendChild(fileItem);
                });
            }
        }

        // Collapse folder trigger
        function toggleFolderCollapse(folderId) {
            const contents = document.getElementById(`contents-${folderId}`);
            const row = contents.previousElementSibling;
            contents.classList.toggle('collapsed');
            row.classList.toggle('collapsed');
            
            const isCollapsed = contents.classList.contains('collapsed');
            localStorage.setItem(`folder_collapsed_${folderId}`, isCollapsed);
        }

        // Inline create folder form controls
        function showNewFolderForm(event) {
            if(event) event.stopPropagation();
            const form = document.getElementById('new-folder-form');
            form.style.display = form.style.display === 'block' ? 'none' : 'block';
            if(form.style.display === 'block') {
                const input = document.getElementById('new-folder-name-input');
                input.value = '';
                input.focus();
            }
        }

        function hideNewFolderForm() {
            document.getElementById('new-folder-form').style.display = 'none';
        }

        function handleNewFolderKey(event) {
            if (event.key === 'Enter') {
                createNewFolder();
            } else if (event.key === 'Escape') {
                hideNewFolderForm();
            }
        }

        function createNewFolder() {
            const input = document.getElementById('new-folder-name-input');
            const name = input.value.trim();
            if (name) {
                const folderId = 'folder-' + Date.now();
                folders.push({ id: folderId, name: name });
                saveState();
                hideNewFolderForm();
                renderSidebarTree();
            }
        }

        // Open file inside iframe viewport
        function openFile(fileId) {
            const items = document.querySelectorAll('.nested-file-item');
            items.forEach(item => item.classList.remove('active'));

            document.getElementById('welcome-screen').style.display = 'none';

            const frames = document.querySelectorAll('.editor-frame');
            frames.forEach(frame => frame.classList.remove('active'));

            const activeFrame = document.getElementById(`iframe-${fileId}`);
            activeFrame.classList.add('active');

            if (!activeFrame.srcdoc && !activeFrame.hasAttribute("src")) {
                const rawHTML = document.getElementById(`data-${fileId}`).value;
                activeFrame.srcdoc = rawHTML;
            }

            activeFileId = fileId;
            document.getElementById('active-title').innerText = files.find(f => f.id === fileId).name;
            renderSidebarTree();
        }

        // Floating context menu logic
        const contextMenu = document.getElementById('context-menu');

        function hideContextMenu() {
            contextMenu.style.display = 'none';
        }

        document.addEventListener('click', hideContextMenu);

        function showFolderMenu(folderId, event) {
            event.stopPropagation();
            const folder = folders.find(f => f.id === folderId);
            if (!folder) return;

            contextMenu.style.left = `${event.clientX}px`;
            contextMenu.style.display = 'block';
            
            setTimeout(() => {
                const rect = contextMenu.getBoundingClientRect();
                if (event.clientY + rect.height > window.innerHeight) {
                    contextMenu.style.top = `${event.clientY - rect.height}px`;
                } else {
                    contextMenu.style.top = `${event.clientY}px`;
                }
            }, 0);

            contextMenu.innerHTML = `
                <div class="context-menu-header">Pasta: ${folder.name}</div>
                <div class="context-menu-item" onclick="renameFolder('${folderId}', event)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:13px; height:13px;"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    Renomear Pasta
                </div>
                <div class="context-menu-item" onclick="deleteFolder('${folderId}', event)" style="color:#ef4444;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:13px; height:13px; color:#ef4444;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    Excluir Pasta
                </div>
            `;
        }

        function showFolderAddMenu(folderId, event) {
            event.stopPropagation();
            const folder = folders.find(f => f.id === folderId);
            if (!folder) return;

            contextMenu.style.left = `${event.clientX}px`;
            contextMenu.style.display = 'block';
            
            setTimeout(() => {
                const rect = contextMenu.getBoundingClientRect();
                if (event.clientY + rect.height > window.innerHeight) {
                    contextMenu.style.top = `${event.clientY - rect.height}px`;
                } else {
                    contextMenu.style.top = `${event.clientY}px`;
                }
            }, 0);

            let menuHTML = `<div class="context-menu-header">Organizar Arquivos</div>`;
            files.forEach(file => {
                const isChecked = file.folderId === folderId;
                menuHTML += `
                    <div class="context-menu-item" onclick="toggleFileInFolder('${file.id}', '${folderId}', event)">
                        <input type="checkbox" ${isChecked ? 'checked' : ''} style="cursor:pointer; margin-right:6px;" onclick="event.stopPropagation(); toggleFileInFolder('${file.id}', '${folderId}', event)">
                        <span>${file.name}</span>
                    </div>
                `;
            });
            contextMenu.innerHTML = menuHTML;
        }

        function toggleFileInFolder(fileId, folderId, event) {
            if(event) event.stopPropagation();
            const file = files.find(f => f.id === fileId);
            if (file) {
                if (file.folderId === folderId) {
                    file.folderId = null; // Remove from folder
                } else {
                    file.folderId = folderId; // Move to folder
                }
                saveState();
                renderSidebarTree();
            }
        }

        function renameFolder(folderId, event) {
            if(event) event.stopPropagation();
            hideContextMenu();
            const folder = folders.find(f => f.id === folderId);
            if (!folder) return;

            const newName = prompt("Digite o novo nome da pasta:", folder.name);
            if (newName && newName.trim()) {
                folder.name = newName.trim();
                saveState();
                renderSidebarTree();
            }
        }

        function deleteFolder(folderId, event) {
            if(event) event.stopPropagation();
            hideContextMenu();
            if (confirm("Tem certeza que deseja excluir esta pasta? Os arquivos dentro dela serão movidos para fora (Raiz).")) {
                files.forEach(file => {
                    if (file.folderId === folderId) file.folderId = null;
                });
                folders = folders.filter(f => f.id !== folderId);
                saveState();
                renderSidebarTree();
            }
        }

        function showFileMenu(fileId, event) {
            event.stopPropagation();
            const file = files.find(f => f.id === fileId);
            if (!file) return;

            contextMenu.style.left = `${event.clientX}px`;
            contextMenu.style.display = 'block';
            
            setTimeout(() => {
                const rect = contextMenu.getBoundingClientRect();
                if (event.clientY + rect.height > window.innerHeight) {
                    contextMenu.style.top = `${event.clientY - rect.height}px`;
                } else {
                    contextMenu.style.top = `${event.clientY}px`;
                }
            }, 0);

            let moveSubmenuHTML = '';
            folders.forEach(folder => {
                if (file.folderId !== folder.id) {
                    moveSubmenuHTML += `
                        <div class="context-menu-item" onclick="moveFileToFolder('${file.id}', '${folder.id}', event)" style="padding-left: 20px;">
                            📁 ${folder.name}
                        </div>
                    `;
                }
            });
            if (file.folderId !== null) {
                moveSubmenuHTML += `
                    <div class="context-menu-item" onclick="moveFileToFolder('${file.id}', null, event)" style="padding-left: 20px;">
                        📄 [Mover para Raiz]
                    </div>
                `;
            }

            contextMenu.innerHTML = `
                <div class="context-menu-header">Arquivo: ${file.name}</div>
                <div class="context-menu-item" onclick="enableRename('${fileId}', event)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:13px; height:13px;"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    Renomear
                </div>
                <div class="context-menu-item" onclick="deleteFile('${fileId}', event)" style="color:#ef4444;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:13px; height:13px; color:#ef4444;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    Excluir Relatório
                </div>
                <div class="context-menu-divider"></div>
                <div class="context-menu-header">Mover para pasta:</div>
                ${moveSubmenuHTML ? moveSubmenuHTML : '<div class="context-menu-item" style="color:var(--text-muted); cursor:default;">Nenhuma pasta criada</div>'}
            `;
        }

        function moveFileToFolder(fileId, targetFolderId, event) {
            if(event) event.stopPropagation();
            hideContextMenu();
            const file = files.find(f => f.id === fileId);
            if (file) {
                file.folderId = targetFolderId;
                saveState();
                renderSidebarTree();
            }
        }

        function deleteFile(fileId, event) {
            if(event) event.stopPropagation();
            hideContextMenu();
            const file = files.find(f => f.id === fileId);
            if (!file) return;

            if (confirm("Tem certeza que deseja excluir o relatório '" + file.name + "'?")) {
                files = files.filter(f => f.id !== fileId);
                saveState();
                
                if (activeFileId === fileId) {
                    const activeFrame = document.getElementById(`iframe-${fileId}`);
                    if (activeFrame) activeFrame.classList.remove('active');
                    document.getElementById('welcome-screen').style.display = 'flex';
                    document.getElementById('active-title').innerText = 'Selecione um Relatório';
                    activeFileId = null;
                }
                
                renderSidebarTree();
            }
        }

        // Inline rename operations
        function enableRename(fileId, event) {
            if (event) event.stopPropagation();
            hideContextMenu();

            const textSpan = document.getElementById(`text-${fileId}`);
            const input = document.getElementById(`input-${fileId}`);
            
            if (textSpan) textSpan.style.display = 'none';
            
            if (input) {
                const file = files.find(f => f.id === fileId);
                input.style.display = 'inline-block';
                input.value = file.name;
                input.focus();
                input.select();
            }
        }

        function saveRename(fileId) {
            const textSpan = document.getElementById(`text-${fileId}`);
            const input = document.getElementById(`input-${fileId}`);

            if (input) {
                const newName = input.value.trim();
                if (newName) {
                    const file = files.find(f => f.id === fileId);
                    file.name = newName;
                    saveState();
                    if (textSpan) textSpan.innerText = newName;
                    
                    if (activeFileId === fileId) {
                        document.getElementById('active-title').innerText = newName;
                    }
                }
                input.style.display = 'none';
            }
            if (textSpan) textSpan.style.display = 'inline-block';
            renderSidebarTree();
        }

        function handleInputKey(fileId, event) {
            if (event.key === 'Enter') {
                saveRename(fileId);
            } else if (event.key === 'Escape') {
                const textSpan = document.getElementById(`text-${fileId}`);
                const input = document.getElementById(`input-${fileId}`);
                if (input) input.style.display = 'none';
                if (textSpan) textSpan.style.display = 'inline-block';
                renderSidebarTree();
            }
        }

        // Toggle full sidebar collapse
        function toggleSidebar() {
            const sidebar = document.querySelector('.secondary-sidebar');
            if (sidebar) sidebar.classList.toggle('collapsed');
        }

        // Keyboard Shortcut listeners
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'b') {
                e.preventDefault();
                toggleSidebar();
            }
        });

        // Initial rendering on page load
        renderSidebarTree();
    
    // Handle primary sidebar navigation
    document.querySelectorAll('.primary-sidebar .icon-item').forEach(item => {
        item.addEventListener('click', () => {
            if (item.classList.contains('logo')) return;
            
            // Handle active class
            document.querySelectorAll('.primary-sidebar .icon-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const isReports = item.getAttribute('data-tooltip') && (item.getAttribute('data-tooltip').includes('Relat') || item.getAttribute('data-tooltip').includes('rios'));
            const isFerramentas = item.getAttribute('data-tooltip') && item.getAttribute('data-tooltip').includes('Ferramentas');
            const isMarketplace = item.getAttribute('data-tooltip') && item.getAttribute('data-tooltip').includes('Marketplace');
            const isProjects = item.getAttribute('data-tooltip') && item.getAttribute('data-tooltip').includes('Projetos');
            const secondarySidebar = document.querySelector('.secondary-sidebar');
            const editorContainer = document.querySelector('.editor-container');
            const comingSoonContainer = document.getElementById('coming-soon-container');
            const marketplaceContainer = document.getElementById('marketplace-container');
            const editorHeader = document.querySelector('.editor-header');
            
            if (isReports || isFerramentas) {
                window.currentSidebarMode = isFerramentas ? 'sessions' : 'reports';
                loadState();
                renderSidebarTree();
                if (secondarySidebar) {
                    secondarySidebar.classList.remove('collapsed');
                    const sidebarTitle = secondarySidebar.querySelector('.sidebar-header h2');
                    if (sidebarTitle) sidebarTitle.textContent = isFerramentas ? 'FERRAMENTAS' : 'RELATÓRIOS';
                }
                if (editorContainer) editorContainer.style.display = '';
                if (editorHeader) editorHeader.style.display = '';
                if (comingSoonContainer) comingSoonContainer.style.display = 'none';
                if (marketplaceContainer) marketplaceContainer.style.display = 'none';
                
                if (isFerramentas) {
                    openFile('dashboard_ninja');
                }
            } else if (isMarketplace) {
                if (secondarySidebar) secondarySidebar.classList.add('collapsed');
                if (editorContainer) editorContainer.style.display = 'none';
                if (editorHeader) editorHeader.style.display = 'none';
                if (comingSoonContainer) comingSoonContainer.style.display = 'none';
                if (marketplaceContainer) marketplaceContainer.style.display = 'block';
            } else {
                if (secondarySidebar) secondarySidebar.classList.add('collapsed');
                if (editorContainer) editorContainer.style.display = 'none';
                if (editorHeader) editorHeader.style.display = 'none';
                if (comingSoonContainer) comingSoonContainer.style.display = 'flex';
                if (marketplaceContainer) marketplaceContainer.style.display = 'none';
            }
        });
    });
