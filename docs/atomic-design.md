# Atomic Design – Pantalla de Perfil / Ajustes

## Átomos (rojo)
- Avatar: foto de perfil
- Text: nombre, correo y etiquetas del menú
- Icon: campana, editar, idioma, feedback, estrella, versión, chevron, inicio, calendario y usuario
- Badge: contador rojo de notificaciones
- Button: botón Logout

## Moléculas (amarillo)
- UserInfo: Text (nombre) + Text (correo)
- NotificationBell: Icon (campana) + Badge
- MenuItem: Icon + Text + Icon (chevron o editar)
- NavItem: Icon de la barra inferior

## Organismos (azul)
- ProfileHeader: Avatar + UserInfo + NotificationBell
- AccountSetting: MenuItem "Account setting"
- SettingsMenu: Language, Feedback, Rate us y New Version (4 MenuItem)
- BottomNav: 3 NavItem (inicio, calendario, perfil)

## Página
ProfilePage = ProfileHeader + AccountSetting + SettingsMenu + Button (Logout) + BottomNav