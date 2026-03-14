export declare const backend: {
  crearPedido: (nombre: string, telefono: string, ciudad: string, cantidad: bigint) => Promise<void>;
  listarPedidos: () => Promise<Array<{ nombre: string; telefono: string; ciudad: string; cantidad: bigint; timestamp: bigint }>>;
};
