# Calculadora de propinas y consumo

Añade productos del menú, elige una propina y revisa el subtotal y el total
en dólares. Puedes eliminar una línea completa del pedido. «Guardar Orden»
limpia el pedido y la propina; la app no guarda un historial.

## Desarrollo

Con Node.js 24 y npm:

```sh
npm ci
npm run dev
npm test
npm run lint
npm run build
```

Las pruebas cubren la acumulación de cantidades y el reinicio de la propina.
El build genera `dist/`; estos comandos no publican ni reemplazan `docs/`.
