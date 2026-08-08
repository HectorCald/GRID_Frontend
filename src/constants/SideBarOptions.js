export const SideBarOptions = [
  {
    title: "MENU",
    items: [
      { id: "home", title: "Inicio", icon: "home", route: "/home" },
      {
        id: "records",
        title: "Registros",
        icon: "receipt",
        submenu: [
          { id: "all-records", title: "Todos Registros", route: "/all-records" },
          { id: "new-register", title: "Nuevo Registro", route: "/new-register" }
        ]
      },
      {
        id: "settings",
        title: "Configuraciones",
        icon: "cog",
        submenu: [
          { id: "all-people", title: "Todas Las Personas", route: "/people" }
        ]
      }
    ]
  }
];
