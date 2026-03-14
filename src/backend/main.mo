import Array "mo:core/Array";
import Time "mo:core/Time";

actor {
  type Pedido = {
    nombre: Text;
    telefono: Text;
    ciudad: Text;
    cantidad: Nat;
    timestamp: Int;
  };

  stable var pedidos: [Pedido] = [];

  public func crearPedido(nombre: Text, telefono: Text, ciudad: Text, cantidad: Nat) : async () {
    let pedido: Pedido = {
      nombre = nombre;
      telefono = telefono;
      ciudad = ciudad;
      cantidad = cantidad;
      timestamp = Time.now();
    };
    let n = pedidos.size();
    pedidos := Array.tabulate<Pedido>(n + 1, func(i) {
      if (i < n) pedidos[i] else pedido
    });
  };

  public query func listarPedidos() : async [Pedido] {
    pedidos
  };
};
