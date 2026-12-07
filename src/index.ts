/**
 * Lo que el paquete ofrece a los modulos.
 *
 * Es la UNICA puerta: los modulos importan de "@dosxdos/shared" y nunca de una ruta
 * de dentro. Asi se puede mover un fichero aqui sin romper a nadie.
 */

// La cabecera compartida
export { AppHeader } from "./components/AppHeader";
export { AppsMenu } from "./components/AppsMenu";
export { UserMenu } from "./components/UserMenu";
export { Footer } from "./components/Footer";
export { CampanaDeAvisos } from "./components/CampanaDeAvisos";

// Piezas sueltas que los modulos tambien usan
export { ModuleIcon } from "./components/ModuleIcon";
export { RemoteIcon } from "./components/RemoteIcon";
export * from "./components/Icons";

// La sesion y el catalogo
export { SessionProvider } from "./contexts/SessionContext";
export { ModulesProvider } from "./contexts/ModulesContext";
export { useSession } from "./hooks/useSession";
export { useFotoDePerfil, avisarFotoCambiada, FOTO_CAMBIADA } from "./hooks/useFotoDePerfil";
export { useModules } from "./hooks/useModules";
export { useAvisos, ABRIR_AVISOS } from "./hooks/useAvisos";
export type { EstadoDeAvisos } from "./hooks/useAvisos";
export { LinkProvider, useLinkComponent } from "./contexts/LinkContext";
export type { LinkComponent } from "./contexts/LinkContext";

// El token
export {
  consumeTokenFromUrl,
  storeToken,
  readToken,
  clearToken,
  currentUser,
  withSessionToken,
  canCarrySessionToken,
  configureTokenStore,
  localStorageStore,
  sessionStorageStore,
  cookieStore,
  // Sesiones revocables (03/11/2026): el refresh y la renovacion
  readRefresh,
  storeRefresh,
  renewSession,
  adoptSession,
  keepSessionAlive,
  signOutEverywhere,
  msUntilExpiry,
  // 0.24 (05/11/2026): la caducidad medida con el reloj del navegador
  isSessionExpired,
  // 0.25: los enlaces a otras aplicaciones pasan por el acceso si la sesion es corta
  configureAuthUrl,
  relinkWithSession,
  // 0.26: sin red, quien tiene refresh sigue dentro con su token caducado
  userWithoutNetwork,
} from "./utils/auth/session";
export type { TokenStore, RenewResult } from "./utils/auth/session";
export { decodeToken, toAuthenticatedUser, isExpired } from "./utils/auth/jwt";

// Ayudas de presentacion
export { visibleApps, displayName, initials } from "./utils/apps";
export { enlaceDeIncidencia } from "./utils/incidencias";
export {
  groupByCategory,
  shouldLabelGroups,
  conFavoritosDelante,
  FAVOURITES_KEY,
} from "./utils/categories";
export type { AppGroup } from "./utils/categories";
export { LEGAL_LINKS } from "./constants/legal";

// Las paginas legales: el texto y el marco, iguales en todas; la cabecera la pone cada aplicacion
export { AvisoLegalPage } from "./legal/AvisoLegalPage";
export { PoliticaPrivacidadPage } from "./legal/PoliticaPrivacidadPage";
export { LegalShell } from "./legal/LegalShell";
export { AvisoLegalContent } from "./legal/AvisoLegalContent";
export { PoliticaPrivacidadContent } from "./legal/PoliticaPrivacidadContent";
export { LegalSection } from "./legal/LegalSection";
export { LEGAL_COMPANY, LEGAL_UPDATED_AT } from "./legal/constants";
export { todayLabel } from "./utils/fecha";
export {
  DEFAULT_CATEGORY,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
} from "./constants/categories";

// Tipos
export type { PortalApp } from "./types/app";
export type { AuthenticatedUser, JwtPayload } from "./types/auth";
export type { AvisoDelHistorial, PaginaDeAvisos } from "./types/aviso";
