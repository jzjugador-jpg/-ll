; El instalador guarda una copia de sí mismo para actualizaciones automáticas. Este programa no las usa: se borra para no ocupar el doble.
!macro customInstall
  Delete "$LOCALAPPDATA\${APP_INSTALLER_STORE_FILE}"
  ${StdUtils.GetParentPath} $R5 "$LOCALAPPDATA\${APP_INSTALLER_STORE_FILE}"
  RMDir "$R5"
!macroend
