import React, { useState, useEffect } from 'react';
import { Network, Database, Palette, X } from 'lucide-react';

// --- Reusable Components ---

const SettingsCard = ({ icon, title, description, buttonText, onClick }) => {
    return (
        <div className="settings-card">
            <div className="card-header">
                {icon}
                <h3 className="card-title">{title}</h3>
            </div>
            <p className="card-description">{description}</p>
            <button onClick={onClick} className="card-button">
                {buttonText}
            </button>
        </div>
    );
};

const ThemeModal = ({ isOpen, onClose, theme, setTheme }) => {
    if (!isOpen) return null;

    const handleReset = () => {
        setTheme({
            sidePanelColor: '#ffffff',
            backgroundColor: '#f9fafb',
            font: 'Inter, sans-serif',
            fontColor: '#1f2937',
        });
    };
    
    const fontOptions = [
        'Inter, sans-serif',
        'Arial, sans-serif',
        'Verdana, sans-serif',
        'Georgia, serif',
        'Times New Roman, serif',
        'Roboto, sans-serif',
        'Lato, sans-serif',
    ];

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <div className="modal-header">
                    <h2 className="modal-title">Customize Theme</h2>
                    <button onClick={onClose} className="modal-close-button">
                        <X size={24} />
                    </button>
                </div>
                <div className="theme-settings-grid">
                    {/* Side Panel Color */}
                    <div className="form-group">
                        <label htmlFor="sidePanelColor">Side Panel Color</label>
                        <div className="color-input-wrapper">
                            <input
                                type="color"
                                id="sidePanelColor"
                                value={theme.sidePanelColor}
                                onChange={(e) => setTheme({ ...theme, sidePanelColor: e.target.value })}
                            />
                            <span>{theme.sidePanelColor}</span>
                        </div>
                    </div>

                    {/* Background Color */}
                    <div className="form-group">
                        <label htmlFor="backgroundColor">Background Color</label>
                        <div className="color-input-wrapper">
                            <input
                                type="color"
                                id="backgroundColor"
                                value={theme.backgroundColor}
                                onChange={(e) => setTheme({ ...theme, backgroundColor: e.target.value })}
                            />
                             <span>{theme.backgroundColor}</span>
                        </div>
                    </div>

                    {/* Font Color */}
                     <div className="form-group">
                        <label htmlFor="fontColor">Font Color</label>
                        <div className="color-input-wrapper">
                            <input
                                type="color"
                                id="fontColor"
                                value={theme.fontColor}
                                onChange={(e) => setTheme({ ...theme, fontColor: e.target.value })}
                            />
                            <span>{theme.fontColor}</span>
                        </div>
                    </div>

                    {/* Font Family */}
                    <div className="form-group font-group">
                        <label htmlFor="font">Font Family</label>
                        <select
                            id="font"
                            className="font-select"
                            value={theme.font}
                            onChange={(e) => setTheme({ ...theme, font: e.target.value })}
                        >
                            {fontOptions.map(font => <option key={font} value={font}>{font.split(',')[0]}</option>)}
                        </select>
                    </div>
                </div>

                <div className="modal-footer">
                    <button onClick={handleReset} className="btn btn-secondary">Reset to Default</button>
                    <button onClick={onClose} className="btn btn-primary">Save Changes</button>
                </div>
            </div>
        </div>
    );
};


// --- Main Page Component ---

const SystemSettingsPage = () => {
    const [isThemeModalOpen, setThemeModalOpen] = useState(false);
    const [theme, setTheme] = useState({
        sidePanelColor: '#ffffff',
        backgroundColor: '#f9fafb',
        font: 'Inter, sans-serif',
        fontColor: '#1f2937',
    });

    // Apply theme changes to the body for a global effect
    useEffect(() => {
        document.body.style.setProperty('--app-bg-color', theme.backgroundColor);
        document.body.style.setProperty('--app-font-family', theme.font);
        document.body.style.setProperty('--app-font-color', theme.fontColor);
        // In a real app, you would target the actual side panel component
        document.body.style.setProperty('--app-side-panel-color', theme.sidePanelColor);
    }, [theme]);

    return (
        <>
            <style>{`
                /* CSS variables for dynamic theming */
                body {
                    --app-bg-color: #f9fafb;
                    --app-font-family: 'Inter', sans-serif;
                    --app-font-color: #1f2937;
                    --app-side-panel-color: #ffffff;
                }
                .page-container {
                    padding: 2rem;
                    background-color: var(--app-bg-color);
                    min-height: 100vh;
                    font-family: var(--app-font-family);
                    color: var(--app-font-color);
                    display: flex;
                }
                .side-panel-preview {
                    width: 250px; /* Example width */
                    background-color: var(--app-side-panel-color);
                    margin-right: 2rem;
                    border-radius: 0.5rem;
                    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
                    padding: 1.5rem;
                    color: #4b5563; /* Fixed color for preview text */
                }
                .main-content { flex: 1; }
                .page-header { margin-bottom: 2rem; }
                .page-title { font-size: 1.875rem; font-weight: 700; }
                .page-subtitle { color: #6b7280; margin-top: 0.25rem; }

                .settings-grid { display: grid; gap: 1.5rem; grid-template-columns: repeat(1, minmax(0, 1fr)); }
                @media (min-width: 1024px) { .settings-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
                
                .settings-card { background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 0.5rem; box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05); padding: 1.5rem; }
                .card-header { display: flex; align-items: center; margin-bottom: 0.5rem; color: #1f2937; }
                .card-title { margin-left: 0.75rem; font-size: 1.125rem; font-weight: 600; }
                .card-description { color: #6b7280; margin-bottom: 1.5rem; }
                .card-button { width: 100%; background-color: #f59e0b; color: #1f2937; border: none; padding: 0.75rem 1rem; border-radius: 0.375rem; font-weight: 600; cursor: pointer; transition: background-color 0.2s; }
                .card-button:hover { background-color: #d97706; }

                /* Modal Styles */
                @keyframes fadeInScale { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
                .modal-backdrop { position: fixed; inset: 0; background-color: rgba(0,0,0,0.5); z-index: 50; display: flex; justify-content: center; align-items: center; }
                .modal-content { background-color: white; border-radius: 0.5rem; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); padding: 2rem; width: 100%; max-width: 40rem; animation: fadeInScale 0.2s ease-out forwards; }
                .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; color: #111827; }
                .modal-title { font-size: 1.5rem; font-weight: 700; }
                .modal-close-button { color: #6b7280; background: none; border: none; cursor: pointer; }

                /* Form Styles */
                .theme-settings-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 1.5rem; }
                @media (min-width: 768px) { .theme-settings-grid { grid-template-columns: repeat(2, 1fr); } }
                .form-group { display: flex; flex-direction: column; }
                .form-group label { margin-bottom: 0.5rem; font-weight: 500; color: #374151; }
                .color-input-wrapper { display: flex; align-items: center; border: 1px solid #d1d5db; border-radius: 0.375rem; padding: 0.5rem; }
                .color-input-wrapper input[type="color"] { width: 2.5rem; height: 2.5rem; border: none; background: none; padding: 0; cursor: pointer; }
                .color-input-wrapper span { margin-left: 0.75rem; font-family: monospace; color: #4b5563; }
                .font-group { grid-column: 1 / -1; } /* Make font selector span full width */
                .font-select { width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.375rem; font-size: 1rem; }

                /* Modal Footer */
                .modal-footer { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 2rem; border-top: 1px solid #e5e7eb; padding-top: 1.5rem; }
                .btn { padding: 0.6rem 1.2rem; border: none; border-radius: 0.375rem; font-weight: 600; cursor: pointer; transition: background-color 0.2s; }
                .btn-primary { background-color: #4f46e5; color: white; }
                .btn-primary:hover { background-color: #4338ca; }
                .btn-secondary { background-color: #e5e7eb; color: #1f2937; }
                .btn-secondary:hover { background-color: #d1d5db; }
            `}</style>

            <div className="page-container">
               
                <div className="main-content">
                    <header className="page-header">
                        <h1 className="page-title">System Settings</h1>
                        <p className="page-subtitle">Configure core system and database parameters</p>
                    </header>

                    <div className="settings-grid">
                        <SettingsCard
                            icon={<Network size={24} />}
                            title="Network Configuration"
                            description="View and manage the core network settings for the application server."
                            buttonText="View Network Settings"
                            onClick={() => alert('Network Settings clicked!')}
                        />
                        <SettingsCard
                            icon={<Database size={24} />}
                            title="Database Management"
                            description="Ensure data integrity by performing regular backups of the system database."
                            buttonText="Manage Backups"
                            onClick={() => alert('Database Management clicked!')}
                        />
                        <SettingsCard
                            icon={<Palette size={24} />}
                            title="Theme Settings"
                            description="Customize the application's appearance, including colors and fonts."
                            buttonText="Customize Theme"
                            onClick={() => setThemeModalOpen(true)}
                        />
                    </div>
                </div>
            </div>

            <ThemeModal
                isOpen={isThemeModalOpen}
                onClose={() => setThemeModalOpen(false)}
                theme={theme}
                setTheme={setTheme}
            />
        </>
    );
};

export default SystemSettingsPage;

