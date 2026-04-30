export const environment = {
  production: false,

  api: {
    productos: 'http://localhost:8081/productos',
    pedidos: 'http://localhost:8082/pedidos',
    usuarios: 'http://localhost:8083/usuarios'
  },

  auth: {
    domain: 'dev-nomnv0fhn3zpzt4t.us.auth0.com',
    clientId: 't52W67XCqLRhDFVhqIiIcY4GFVRi491f', // 👈 TU SPA
    audience: 'https://smartlogix-api',
    redirectUri: 'http://localhost:4200'
  }
};