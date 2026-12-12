import React, { useState } from 'react';
import {
  ArrowDownToLine, ChevronDown, ChevronUp, Heart, Lock, Map, RotateCcw,
  Settings as SettingsIcon, Wifi, Wrench, Check, Brain, Zap,
  Package, Palette, Shield, Coffee, Star, Database, Eye, GraduationCap, Cpu, Plug, Cloud, Download,
} from 'lucide-react';
import { openExternal } from './utils/openExternal';
import type { ElectronAPI } from '../../electron/types';
import { useI18n } from './i18n';
import PrivacySettings from './PrivacySettings';
import { RequireUnlock } from './AppLock';
import LanguageSettings from './LanguageSettings';
import ExternalToolsSettings from './ExternalToolsSettings';
import AIEngineSettings from './AIEngineSettings';
import OllamaSettings from './OllamaSettings';
import BrainBSettings from './BrainBSettings';
import HardwareCheck from './HardwareCheck';
import McpBridgeSettings from './McpBridgeSettings';
import ByoAiSettings from './ByoAiSettings';
import { UpdateSettings } from './UpdateNotice';
import ScreenAwarenessSettings from './ScreenAwarenessSettings';
import LessonsReviewSettings from './LessonsReviewSettings';
import AnythingLLMSettings from './AnythingLLMSettings';
import { SettingsImportExport } from './SettingsImportExport';
import TutorialResetSettings from './TutorialResetSettings';
import VersionInfo from './VersionInfo';
import { CreditsPanel } from './CreditsPanel';

// ─── Credits Section ─────────────────────────────────────────────────────────

const CredsSection: React.FC = () => {
  const { t } = useI18n();
  const [showCreditPanel, setShowCreditPanel] = useState(false);

  return (
    <div className="space-y-4 text-sm">
      <div className="p-3 rounded-md border border-emerald-700/30 bg-emerald-900/10 text-emerald-200 text-xs">
        <div className="font-semibold mb-1 flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-400" />
          {t('settings.hub.credits.builtWithLove', 'Built with Love, Powered by These Tools & Libraries')}
        </div>
        <p>
          {t('settings.hub.credits.intro', 'Mossy stands on the shoulders of giants. Every feature you use is powered by dedicated developers and vibrant communities. Click below to see the full searchable credits, licenses, and attributions for all tools and frameworks.')}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setShowCreditPanel(true)}
        className="flex items-center gap-2 px-4 py-2 rounded-md bg-rose-700 hover:bg-rose-600 text-white font-semibold text-xs transition-colors"
      >
        <Heart className="w-4 h-4" />
        {t('settings.hub.credits.viewFull', 'View Full Credits & Licenses')}
      </button>

      {showCreditPanel && (
        <CreditsPanel onClose={() => setShowCreditPanel(false)} />
      )}

      <div className="rounded-md border border-slate-700 bg-slate-800/30 p-4 space-y-3 text-xs">
        <div>
          <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
            <Package className="w-4 h-4 text-slate-400" /> {t('settings.hub.credits.coreFramework', 'Core Framework')}
          </h4>
          <ul className="space-y-1 text-slate-300">
            <li>• <strong>Electron</strong> — {t('settings.hub.credits.electron', 'Cross-platform desktop framework (MIT)')}</li>
            <li>• <strong>React</strong> — {t('settings.hub.credits.react', 'UI library by Meta (MIT)')}</li>
            <li>• <strong>TypeScript</strong> — {t('settings.hub.credits.typescript', 'Typed JavaScript by Microsoft (Apache 2.0)')}</li>
            <li>• <strong>Vite</strong> — {t('settings.hub.credits.vite', 'Next-gen build tool (MIT)')}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
            <Brain className="w-4 h-4 text-slate-400" /> {t('settings.hub.credits.aiMl', 'AI & Machine Learning')}
          </h4>
          <ul className="space-y-1 text-slate-300">
            <li>• <strong>Ollama</strong> — {t('settings.hub.credits.ollama', 'Local LLM runtime (MIT)')}</li>
            <li>• <strong>PyTorch</strong> — {t('settings.hub.credits.pytorch', 'ML framework by Meta (BSD)')}</li>
            <li>• <strong>NumPy</strong> — {t('settings.hub.credits.numpy', 'Numerical computing (BSD 3-Clause)')}</li>
            <li>• <strong>Krea AI Suite</strong> — {t('settings.hub.credits.krea', 'AI image, video & 3D generation (Commercial / krea.ai)')}</li>
            <li>• <strong>BRIA AI RMBG-2.0</strong> — {t('settings.hub.credits.rmbg', 'Background removal (CC BY-NC 4.0, non-commercial use only)')}</li>
            <li>• <strong>ComfyUI_LayerStyle</strong> — {t('settings.hub.credits.layerstyle', 'Layer compositing effects (MIT)')}</li>
            <li>• <strong>ComfyUI-Impact-Pack / -Subpack</strong> — {t('settings.hub.credits.impactpack', 'Face detailing (GPL-3.0)')}</li>
            <li>• <strong>ComfyUI-IC-Light</strong> — {t('settings.hub.credits.iclight', 'AI relighting (Apache 2.0)')}</li>
            <li>• <strong>ComfyUI-SUPIR</strong> — {t('settings.hub.credits.supir', 'Photo-realistic upscaling (Custom non-commercial license, SupPixel Pty Ltd — non-commercial use only)')}</li>
            <li>• <strong>ComfyUI_UltimateSDUpscale</strong> — {t('settings.hub.credits.ultimatesdupscale', 'Tiled SD upscaling (GPL-3.0)')}</li>
            <li>• <strong>ComfyUI-layerdiffuse</strong> — {t('settings.hub.credits.layerdiffuse', 'Native-transparency generation (Apache 2.0)')}</li>
            <li>• <strong>ComfyUI-Inpaint-CropAndStitch</strong> — {t('settings.hub.credits.inpaintcropstitch', 'Crop-and-stitch inpainting (GPL-3.0)')}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
            <Palette className="w-4 h-4 text-slate-400" /> {t('settings.hub.credits.uiDesign', 'UI & Design')}
          </h4>
          <ul className="space-y-1 text-slate-300">
            <li>• <strong>TailwindCSS</strong> — {t('settings.hub.credits.tailwind', 'Utility-first CSS (MIT)')}</li>
            <li>• <strong>Lucide Icons</strong> — {t('settings.hub.credits.lucide', 'Icon library (ISC)')}</li>
            <li>• <strong>react-markdown</strong> — {t('settings.hub.credits.reactMarkdown', 'Markdown renderer (MIT)')}</li>
            <li>• <strong>Recharts</strong> — {t('settings.hub.credits.recharts', 'Charts library (MIT)')}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
            <Wrench className="w-4 h-4 text-slate-400" /> {t('settings.hub.credits.moddingTools', 'Modding Tools (separate downloads)')}
          </h4>
          <ul className="space-y-1 text-slate-300">
            <li>• <strong>Blender</strong> — {t('settings.hub.credits.blender', '3D modeling (GPL 2.0)')}</li>
            <li>• <strong>PyNifly</strong> — {t('settings.hub.credits.pynifly', 'NIF import/export for Blender by BadDogSkyrim (GPL 3.0)')}</li>
            <li>• <strong>xEdit / FO4Edit</strong> — {t('settings.hub.credits.xedit', 'Plugin editor by ElminsterAU (MPL-2.0)')}</li>
            <li>• <strong>Creation Kit</strong> — {t('settings.hub.credits.creationKit', 'Official Bethesda modding tool')}</li>
            <li>• <strong>NifSkope</strong> — {t('settings.hub.credits.nifskope', 'NIF mesh & texture viewer by hexabits (GPL 3.0)')}</li>
            <li>• <strong>Mod Organizer 2</strong> — {t('settings.hub.credits.mo2', 'Mod manager by Tannin42 / MO2 Team (GPL 3.0)')}</li>
            <li>• <strong>Vortex</strong> — {t('settings.hub.credits.vortex', 'Mod manager by Nexus Mods')}</li>
            <li>• <strong>F4SE</strong> — {t('settings.hub.credits.f4se', 'Fallout 4 Script Extender by ianpatt & behippo')}</li>
            <li>• <strong>LOOT</strong> — {t('settings.hub.credits.loot', 'Load Order Optimisation Tool (GPL 3.0)')}</li>
            <li>• <strong>BodySlide & Outfit Studio</strong> — {t('settings.hub.credits.bodyslide', 'Body morphing by ousnius & Caliente (GPL 3.0)')}</li>
            <li>• <strong>B.A.E.</strong> — {t('settings.hub.credits.bae', 'Bethesda Archive Extractor by jonwd7')}</li>
            <li>• <strong>GIMP</strong> — {t('settings.hub.credits.gimp', 'GNU Image Manipulation Program (GPL 3.0)')}</li>
            <li>• <strong>UModel (UEViewer)</strong> — {t('settings.hub.credits.umodel', 'Unreal Engine asset viewer by Gildor')}</li>
          </ul>
        </div>

        <div className="pt-2 border-t border-slate-700">
          <p className="text-slate-400">
            {t('settings.hub.credits.andMore', '...and 100+ more dependencies. Click')} <strong>{t('settings.hub.credits.viewFull', 'View Full Credits & Licenses')}</strong> {t('settings.hub.credits.andMoreSuffix', 'above for the complete searchable list with version numbers and license links.')}
          </p>
        </div>
      </div>

      <div className="p-3 rounded-md border border-blue-700/30 bg-blue-900/10 text-blue-200 text-xs space-y-2">
        <div className="font-semibold flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-400" /> {t('settings.hub.credits.licenseCompliance', 'License Compliance')}
        </div>
        <p>
          {t('settings.hub.credits.complianceIntro', 'Mossy respects all open-source licenses. Our LICENSE and CREDITS.md files are included in your installation folder and this app bundle for transparency and attribution.')}
        </p>
        <p className="text-blue-300">
          {t('settings.hub.credits.foundIssue', 'Found a license issue?')}{' '}
          <a
            href="https://github.com/POINTYTHRUNDRA654/mossy-ai/issues/new?title=License%20Compliance%20Issue"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-blue-200"
            onClick={(e) => {
              const bridge = (window as any).electron?.api || (window as any).electronAPI;
              if (bridge?.openExternal) {
                e.preventDefault();
                void bridge.openExternal('https://github.com/POINTYTHRUNDRA654/mossy-ai/issues/new?title=License%20Compliance%20Issue');
              }
            }}
          >
            {t('settings.hub.credits.reportGithub', 'Report it on GitHub')}
          </a>
        </p>
      </div>
    </div>
  );
};

// ─── Utility Hook for Tracking Activated Settings Buttons ────────────────────

export const useSettingsActivation = () => {
  const readActivatedButtons = (): string[] => {
    try {
      const raw = localStorage.getItem('mossy_settings_activated_buttons');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const markActivated = (buttonId: string) => {
    const activated = new Set(readActivatedButtons());
    activated.add(buttonId);
    localStorage.setItem('mossy_settings_activated_buttons', JSON.stringify(Array.from(activated)));
    window.dispatchEvent(new CustomEvent('settings-button-activated', { detail: { buttonId } }));
  };

  const isActivated = (buttonId: string) => {
    const activated = new Set(readActivatedButtons());
    return activated.has(buttonId);
  };

  return { markActivated, isActivated };
};

// ─── Custom Button Wrapper for Settings ──────────────────────────────────────

export const SettingsButton: React.FC<{
  id: string;
  children: React.ReactNode;
  onClick: () => void | Promise<void>;
  className?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}> = ({ id, children, onClick, className = '', disabled, variant = 'primary' }) => {
  const [isActivated, setIsActivated] = useState(false);
  const { markActivated, isActivated: checkActivated } = useSettingsActivation();

  React.useEffect(() => {
    setIsActivated(checkActivated(id));
    const handleActivated = (e: CustomEvent) => {
      if (e.detail.buttonId === id) setIsActivated(true);
    };
    window.addEventListener('settings-button-activated', handleActivated as EventListener);
    return () => window.removeEventListener('settings-button-activated', handleActivated as EventListener);
  }, [id, checkActivated]);

  const handleClick = async () => {
    await onClick();
    markActivated(id);
    setIsActivated(true);
  };

  const baseClass = variant === 'primary'
    ? 'bg-emerald-700 hover:bg-emerald-600 text-white'
    : 'bg-slate-700 hover:bg-slate-600 text-white';

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={
        'flex items-center gap-2 px-4 py-2 rounded-md ' + baseClass +
        ' font-semibold text-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed ' +
        className +
        (isActivated ? ' ring-2 ring-emerald-400 ring-offset-1 ring-offset-slate-900' : '')
      }
    >
      {children}
      {isActivated && <Check className="w-4 h-4 ml-auto" />}
    </button>
  );
};

// ─── Internet Access Test Panel ───────────────────────────────────────────────

type ProviderResult = {
  name: string;
  url: string;
  ok: boolean;
  result?: string;
  empty?: boolean;
  error?: string;
  ms: number;
};

type TestReport = {
  providers: ProviderResult[];
  wikiOk: boolean;
  generalOk: boolean;
  summary: string;
};

const PROVIDER_ERROR_DISPLAY_LENGTH = 60;

const InternetTestPanel: React.FC = () => {
  const { t } = useI18n();
  const [running, setRunning] = useState(false);
  const [report, setReport] = useState<TestReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runTest = async () => {
    setRunning(true);
    setReport(null);
    setError(null);
    try {
      const api: ElectronAPI | undefined = (window.electron?.api ?? (window as unknown as { electronAPI?: ElectronAPI }).electronAPI);
      if (typeof api?.testInternetAccess !== 'function') {
        setError('testInternetAccess API not available — make sure you are running inside Electron.');
        return;
      }
      const result = await api.testInternetAccess();
      setReport(result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-4 text-sm">
      <p className="text-slate-300 text-xs">
        {t('settings.hub.internet.description', 'Probes every search provider Mossy uses (Fallout Wiki, Fandom, DuckDuckGo, Wikipedia) and shows which ones are reachable right now.')}
      </p>

      <SettingsButton
        id="test-internet-access"
        onClick={runTest}
        disabled={running}
        variant="primary"
      >
        <Wifi className={'w-4 h-4 ' + (running ? 'animate-pulse' : '')} />
        {running ? t('settings.hub.internet.testing', 'Testing...') : t('settings.hub.internet.testBtn', 'Test Internet Access Now')}
      </SettingsButton>

      {error && (
        <div className="rounded-md border border-red-700/50 bg-red-900/20 p-3 text-xs text-red-300 font-mono">
          {error}
        </div>
      )}

      {report && (
        <div className="space-y-3">
          <div className={
            'rounded-md border p-3 text-xs font-semibold ' +
            (report.wikiOk && report.generalOk
              ? 'border-emerald-600/50 bg-emerald-900/20 text-emerald-300'
              : report.wikiOk || report.generalOk
                ? 'border-yellow-600/50 bg-yellow-900/20 text-yellow-300'
                : 'border-red-600/50 bg-red-900/20 text-red-300')
          }>
            {report.summary}
          </div>

          <div className="rounded-md border border-slate-700/50 overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-800/60 text-slate-400 text-left">
                  <th className="px-3 py-2 font-semibold">{t('settings.hub.internet.providerCol', 'Provider')}</th>
                  <th className="px-3 py-2 font-semibold">{t('settings.hub.internet.statusCol', 'Status')}</th>
                  <th className="px-3 py-2 font-semibold">{t('settings.hub.internet.timeCol', 'Time')}</th>
                </tr>
              </thead>
              <tbody>
                {report.providers.map((p, i) => (
                  <tr key={i} className="border-t border-slate-700/30">
                    <td className="px-3 py-2 font-mono text-slate-200">{p.name}</td>
                    <td className="px-3 py-2">
                      {p.ok ? (
                        <span className="text-emerald-400 font-semibold">{t('settings.hub.internet.ok', 'OK')}</span>
                      ) : p.empty ? (
                        <span className="text-yellow-400 font-semibold">{t('settings.hub.internet.empty', 'Empty')}</span>
                      ) : (
                        <span className="text-red-400 font-semibold">{p.error?.slice(0, PROVIDER_ERROR_DISPLAY_LENGTH)}</span>
                      )}
                    </td>
                    <td className="px-3 py-2 text-slate-400 font-mono">{p.ms}ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {report.providers.find((p) => p.ok && p.result) && (
            <div className="rounded-md border border-slate-700/50 bg-slate-900/30 p-3">
              <div className="text-xs font-semibold text-slate-300 mb-1">
                {t('settings.hub.internet.sampleResultFrom', 'Sample result from')} {report.providers.find((p) => p.ok && p.result)?.name}:
              </div>
              <div className="text-xs text-slate-400 font-mono whitespace-pre-wrap">
                {report.providers.find((p) => p.ok && p.result)?.result}
              </div>
            </div>
          )}

          {!report.wikiOk && !report.generalOk && (
            <div className="rounded-md border border-yellow-700/30 bg-yellow-900/10 p-3 text-xs text-yellow-200 space-y-1">
              <div className="font-semibold">{t('settings.hub.internet.troubleshootTitle', 'Troubleshooting DNS failures:')}</div>
              <ul className="list-disc list-inside space-y-0.5 text-yellow-300/80">
                <li>Open Command Prompt and run: <code className="font-mono bg-black/30 px-1 rounded">nslookup fallout.wiki 8.8.8.8</code></li>
                <li>Check if a firewall or VPN is blocking outbound HTTPS</li>
                <li>Allowlist: <code className="font-mono bg-black/30 px-1 rounded">fallout.wiki fallout.fandom.com api.duckduckgo.com en.wikipedia.org</code></li>
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ─── Hub Component ────────────────────────────────────────────────────────────

type HubSection = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  content: React.ReactNode;
  badge?: string;
  badgeStyle?: string;
};

const SettingsHub: React.FC = () => {
  const { t } = useI18n();
  const [expandedSection, setExpandedSection] = useState<string>('privacy');

  const toggleSection = (id: string) => {
    setExpandedSection((current) => (current === id ? '' : id));
  };

  const sections: HubSection[] = [
    {
      id: 'your-pc',
      title: t('settings.hub.yourPc.title', 'Your PC: what Mossy can run'),
      description: t('settings.hub.yourPc.desc', 'Checks your graphics card, memory and disk, shows which AI features fit, and links what to install. Recheck after installing something.'),
      icon: Cpu,
      content: <HardwareCheck embedded />,
    },
    {
      id: 'privacy',
      title: t('settings.hub.step1.title', 'Step 1: Privacy & Security'),
      description: t('settings.hub.step1.desc', 'Control data collection, sharing, security rules, and memory storage.'),
      icon: Lock,
      content: <RequireUnlock><PrivacySettings embedded /></RequireUnlock>,
    },
    {
      id: 'language',
      title: t('settings.hub.step2.title', 'Step 2: Language'),
      description: t('settings.hub.step2.desc', 'Choose the UI language and request new translations.'),
      icon: Map,
      content: <LanguageSettings embedded />,
    },
    {
      id: 'ai-engine',
      title: t('settings.hub.step3.title', 'Step 3: AI Engine'),
      description: t('settings.hub.step3.desc', 'Select your local AI (Ollama or KoboldCpp), model, response length, and self-critique.'),
      icon: Brain,
      content: <AIEngineSettings embedded />,
    },
    {
      id: 'ollama',
      title: t('settings.hub.step3b.title', 'Step 4: Local LLM — Ollama'),
      description: t('settings.hub.step3b.desc', 'Run open-source models locally for fully offline AI assistance.'),
      icon: Zap,
      content: <OllamaSettings embedded />,
      badge: t('settings.hub.step3b.badge', 'OPTIONAL'),
      badgeStyle: 'bg-slate-800 border-slate-600 text-slate-400',
    },
    {
      id: 'brainb',
      title: t('settings.hub.stepBrainB.title', 'Step 5: Local RAG Tutor — Brain B'),
      description: t('settings.hub.stepBrainB.desc', "Mossy's own local knowledge base + tutoring contract — NVIDIA GPU required, started manually."),
      icon: Database,
      content: <BrainBSettings embedded />,
      badge: t('settings.hub.step3b.badge', 'OPTIONAL'),
      badgeStyle: 'bg-violet-900/40 border-violet-700/40 text-violet-300',
    },
    {
      id: 'lessons',
      title: t('settings.hub.stepLessons.title', 'Step 5b: Lessons Review — What Mossy Is Learning'),
      description: t('settings.hub.stepLessons.desc', 'Approve or reject lessons proposed while you work. Approved lessons shape her chat and voice answers.'),
      icon: GraduationCap,
      content: <LessonsReviewSettings embedded />,
    },
    {
      id: 'screenAwareness',
      title: t('settings.hub.stepScreenAwareness.title', 'Step 6: Screen Awareness (Seeing) — Blender'),
      description: t('settings.hub.stepScreenAwareness.desc', 'Watches Blender in real time for known mistakes and speaks a live correction — first-slice feature, Blender only.'),
      icon: Eye,
      content: <ScreenAwarenessSettings embedded />,
      badge: t('settings.hub.stepScreenAwareness.badge', 'OPTIONAL'),
      badgeStyle: 'bg-cyan-900/40 border-cyan-700/40 text-cyan-300',
    },
    {
      id: 'anythingllm',
      title: t('settings.hub.step3c.title', 'Step 7: AnythingLLM — RAG Knowledge Engine'),
      description: t('settings.hub.step3c.desc', 'Vector-based document retrieval for Memory Vault and Knowledge Hub semantic search.'),
      icon: Database,
      content: <AnythingLLMSettings embedded />,
      badge: t('settings.hub.step3b.badge', 'OPTIONAL'),
      badgeStyle: 'bg-cyan-900/40 border-cyan-700/40 text-cyan-300',
    },
    {
      id: 'updates',
      title: t('settings.hub.updates.title', 'Updates'),
      description: t('settings.hub.updates.desc', 'Get told when a new version of Mossy is on GitHub, or check now.'),
      icon: Download,
      content: <UpdateSettings />,
    },
    {
      id: 'byo-ai',
      title: t('settings.hub.byoAi.title', 'Your own AI service (optional)'),
      description: t('settings.hub.byoAi.desc', 'Mossy runs on local AI. If you want, connect your own OpenAI, Groq, OpenRouter or other OpenAI-compatible account with your own key.'),
      icon: Cloud,
      content: <ByoAiSettings />,
      badge: t('settings.hub.step3b.badge', 'OPTIONAL'),
      badgeStyle: 'bg-cyan-900/40 border-cyan-700/40 text-cyan-300',
    },
    {
      id: 'mcp-bridge',
      title: t('settings.hub.mcpBridge.title', 'Claude / MCP bridge'),
      description: t('settings.hub.mcpBridge.desc', 'Let Claude Code or another MCP client use Mossy\'s tools on this PC. Off by default.'),
      icon: Plug,
      content: <McpBridgeSettings />,
      badge: t('settings.hub.step3b.badge', 'OPTIONAL'),
      badgeStyle: 'bg-cyan-900/40 border-cyan-700/40 text-cyan-300',
    },
    {
      id: 'external-tools',
      title: t('settings.hub.step4.title', 'Step 8: External Tools'),
      description: t('settings.hub.step4.desc', 'Point Mossy at your FO4 modding toolchain and verify paths.'),
      icon: Wrench,
      content: <ExternalToolsSettings embedded />,
    },
    {
      id: 'import-export',
      title: t('settings.hub.step5.title', 'Step 9: Backup & Restore'),
      description: t('settings.hub.step5.desc', 'Export or import a settings snapshot for quick recovery.'),
      icon: ArrowDownToLine,
      content: <SettingsImportExport embedded />,
    },
    {
      id: 'tutorial-reset',
      title: t('settings.hub.step6.title', 'Step 10: Tutorial & Onboarding'),
      description: t('settings.hub.step6.desc', 'Replay the installation tutorial and first-run onboarding experience.'),
      icon: RotateCcw,
      content: <TutorialResetSettings embedded />,
    },
    {
      id: 'internet-test',
      title: t('settings.hub.step7.title', 'Step 11: Internet Access Test'),
      description: t('settings.hub.step7.desc', 'Verify Mossy can reach search providers and go online.'),
      icon: Wifi,
      content: <InternetTestPanel />,
    },
    {
      id: 'credits',
      title: t('settings.hub.credits.title', 'Credits & Acknowledgments'),
      description: t('settings.hub.credits.desc', 'View the open-source projects and tools that power Mossy.'),
      icon: Heart,
      content: <CredsSection />,
    },
    {
      id: 'support',
      title: t('settings.hub.support.title', 'Support the Developer'),
      description: t('settings.hub.support.desc', 'Help keep Mossy.Space and the FO4 Advanced AI project alive.'),
      icon: Coffee,
      badge: t('settings.hub.step3b.badge', 'OPTIONAL'),
      badgeStyle: 'bg-amber-900/40 border-amber-600/40 text-amber-300',
      content: (
        <div className="space-y-4 text-sm">
          <p className="text-slate-300 text-xs leading-relaxed">
            {t('settings.hub.support.intro', "Mossy.Space is a free, passion-driven project. If it's helped your modding workflow, consider supporting continued development — every contribution helps keep the lights on.")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => void openExternal('https://www.patreon.com/c/Pointytundra654')}
              className="flex items-center gap-3 p-4 rounded-lg border border-orange-600/40 bg-orange-900/20 hover:bg-orange-900/40 hover:border-orange-500/60 transition-all text-left group"
            >
              <Star className="w-6 h-6 text-orange-400 shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <div className="font-semibold text-orange-200 text-sm">{t('home.support.patreon', 'Patreon')}</div>
                <div className="text-xs text-orange-300/70">{t('settings.hub.support.patreonDesc', 'Monthly membership & exclusive updates')}</div>
              </div>
            </button>
            <button
              onClick={() => void openExternal('https://buymeacoffee.com/tundra654')}
              className="flex items-center gap-3 p-4 rounded-lg border border-yellow-600/40 bg-yellow-900/20 hover:bg-yellow-900/40 hover:border-yellow-500/60 transition-all text-left group"
            >
              <Coffee className="w-6 h-6 text-yellow-400 shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <div className="font-semibold text-yellow-200 text-sm">{t('home.support.coffee', 'Buy Me a Coffee')}</div>
                <div className="text-xs text-yellow-300/70">{t('settings.hub.support.coffeeDesc', 'One-time tip, any amount')}</div>
              </div>
            </button>
          </div>
          <p className="text-slate-500 text-xs">{t('settings.hub.support.thankYou', 'Thank you for using Mossy.Space. Your support means everything.')}</p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-full bg-[#0b0f0b] text-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-3 mb-8">
          <div className="text-[10px] font-mono tracking-[0.3em] text-emerald-400/70 uppercase">{t('settings.hub.eyebrow', 'Mossy Core — Settings')}</div>
          <div className="flex items-center gap-3">
            <SettingsIcon className="w-7 h-7 text-emerald-300" />
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">{t('settings.hub.title', 'Settings Hub (All-in-One)')}</h1>
          </div>
          <p className="text-sm font-medium text-slate-300 max-w-2xl">
            {t('settings.hub.subtitle', 'One ordered flow for privacy, language, AI engine, external tools, and backup workflows.')}
          </p>
        </div>

        <div className="mb-6 rounded-lg border border-emerald-700/30 bg-emerald-900/10 p-4 text-xs font-medium text-slate-300">
          <div className="font-bold text-slate-200">{t('settings.hub.flowTitle', 'Flow (Read in Order)')}</div>
          <ol className="list-decimal list-inside mt-2 space-y-1 text-slate-300">
            <li>{t('settings.hub.flow1', 'Lock down privacy and security basics')}</li>
            <li>{t('settings.hub.flow2', 'Choose your preferred UI language')}</li>
            <li>{t('settings.hub.flow3', 'Configure the AI engine (provider, model, response length, self-critique)')}</li>
            <li>{t('settings.hub.flow4', 'Optional: set up a local Ollama LLM for offline use')}</li>
            <li>{t('settings.hub.flow4b', 'Optional: enable Brain B, Mossy\'s local RAG tutor (NVIDIA GPU required)')}</li>
            <li>{t('settings.hub.flow4c', 'Optional: enable Screen Awareness for live Blender correction')}</li>
            <li>{t('settings.hub.flow4d', 'Optional: enable AnythingLLM for Memory Vault / Knowledge Hub semantic search')}</li>
            <li>{t('settings.hub.flow5', 'Point Mossy at your FO4 modding toolchain')}</li>
            <li>{t('settings.hub.flow6', 'Export a clean backup snapshot')}</li>
            <li>{t('settings.hub.flow7', 'Replay the installation tutorial if needed')}</li>
            <li>{t('settings.hub.flow8', 'Verify Mossy can reach search providers and go online')}</li>
          </ol>
        </div>

        <div className="flex flex-col gap-4" data-settings-sections="1" style={{ flexShrink: 0 }}>
          {sections.map((section) => {
            const isExpanded = expandedSection === section.id;
            const Icon = section.icon;

            return (
              <div key={section.id} className="border border-slate-800 rounded-lg overflow-hidden bg-black/30">
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left bg-slate-900/50 hover:bg-slate-900/70 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-5 h-5 text-emerald-300 flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-black text-white">{section.title}</span>
                        {section.badge && (
                          <span className={'text-[10px] px-2 py-0.5 rounded-full border font-mono ' + (section.badgeStyle || 'bg-slate-800 border-slate-600 text-slate-400')}>
                            {section.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium text-slate-300 truncate">{section.description}</div>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-emerald-300 flex-shrink-0 ml-3" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-emerald-300 flex-shrink-0 ml-3" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-4 bg-[#0a0e0a] border-t border-slate-800">
                    {section.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <VersionInfo embedded />
        </div>
      </div>
    </div>
  );
};

export default SettingsHub;
