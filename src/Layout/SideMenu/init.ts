export interface Imenu {
  /** 功能路徑 */
  pathUrl: string;
  /** 功能名稱 */
  name: string;
  /** 子選單功能 */
  menus?: Imenu[];
  /** iconName */
  icon?: string;
  toggle?: boolean;
  active?: boolean;
  subActive?: boolean;
}

