export type ViewportId = "desktop" | "mobile";

export interface ViewportSpec {
  id: ViewportId;
  width: number;
  height: number;
  label: string;
}

export const VIEWPORTS: ViewportSpec[] = [
  { id: "desktop", width: 1440, height: 900, label: "1440×900" },
  { id: "mobile", width: 390, height: 844, label: "390×844" },
];

export type BackgroundKind = "solid" | "gradient" | "image" | "overlay" | "unavailable";

export interface ColorValue {
  raw: string;
  normalized: string | "Unavailable";
}

export interface BoxMetrics {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SpacingBox {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface TypographyInfo {
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  letterSpacing: string;
  color: string;
  textAlign: string;
  textTransform: string;
}

export interface BorderInfo {
  width: string;
  style: string;
  color: string;
  radius: string;
}

export interface ShadowInfo {
  boxShadow: string;
}

export interface BackgroundInfo {
  kind: BackgroundKind;
  color: string;
  image: string;
  gradient: string | null;
  notes: string[];
}

export interface ButtonStateStyles {
  background: string;
  color: string;
  border: string;
  boxShadow: string;
  outline: string;
  transform: string;
}

export interface ButtonInfo {
  id: string;
  label: string;
  sectionId: string | null;
  tagName: string;
  bounds: BoxMetrics;
  padding: SpacingBox;
  fill: string;
  typography: TypographyInfo;
  border: BorderInfo;
  radius: string;
  hover: ButtonStateStyles | "Unavailable";
  focusVisible: ButtonStateStyles | "Unavailable";
}

export type SectionRole =
  | "navigation"
  | "hero"
  | "form"
  | "content-grid"
  | "footer"
  | "cta"
  | "content"
  | "other";

export interface SectionInfo {
  id: string;
  role: SectionRole;
  label: string;
  selectorHint: string;
  bounds: BoxMetrics;
  containerWidth: number | "Unavailable";
  alignment: string;
  columns: number | "Unavailable";
  gap: string;
  padding: SpacingBox;
  margin: SpacingBox;
  typography: TypographyInfo;
  foreground: string;
  background: BackgroundInfo;
  border: BorderInfo;
  shadow: ShadowInfo;
  childrenSummary: string;
  variants?: string[];
  groupKey?: string;
}

export interface ResponsiveDiff {
  sectionId: string;
  changes: string[];
  claimedBreakpoint: string | null;
}

export interface ViewportCapture {
  viewport: ViewportSpec;
  finalUrl: string;
  capturedAt: string;
  screenshotBase64: string;
  pageWidth: number;
  pageHeight: number;
  sections: SectionInfo[];
  buttons: ButtonInfo[];
  pageRules: PageDesignRules;
}

export interface PageDesignRules {
  bodyBackground: BackgroundInfo;
  defaultFontFamily: string;
  defaultFontSize: string;
  defaultTextColor: string;
  maxContentWidth: number | "Unavailable";
  primaryActionSelector: string | null;
}

export interface DnsRecordSet {
  hostname: string;
  ipv4: string[];
  ipv6: string[];
  lookupAt: string;
  notes: string[];
  hostingHint: string | null;
}

export interface HostInfo {
  requestedHostname: string;
  finalHostname: string;
  redirected: boolean;
  requested: DnsRecordSet;
  final: DnsRecordSet;
  label: "public DNS results";
}

export interface AnalysisSuccess {
  ok: true;
  requestedUrl: string;
  finalUrl: string;
  analyzedAt: string;
  desktop: ViewportCapture;
  mobile: ViewportCapture;
  responsiveDiffs: ResponsiveDiff[];
  host: HostInfo;
  prompt: string;
  warnings: string[];
}

export interface AnalysisFailure {
  ok: false;
  error: {
    code:
      | "INVALID_URL"
      | "BLOCKED_DESTINATION"
      | "TIMEOUT"
      | "LOGIN_WALL"
      | "NAVIGATION_FAILED"
      | "RENDER_FAILED"
      | "RESOURCE_LIMIT";
    message: string;
    details?: string;
  };
}

export type AnalysisResult = AnalysisSuccess | AnalysisFailure;

export interface AnalyzeRequestBody {
  url: string;
}
