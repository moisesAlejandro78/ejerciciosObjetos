class Usuario {
    constructor(nombre,edad,carrera) {
        this.nombre=nombre;
        this.edad=edad;
        this.carrera=carrera;
    }
    saludar(){
        console.log("Hola, soy "+this.nombre+" y estudio "+this.carrera);
    }
}

let moises=new Usuario("Moises", 24, "ing de sistemas.");

moises.saludar();
console.log(moises.edad);

let producto={
    nombre:"yambal",
    precio:220,
    stock:20,

    verProducto(){
        console.log("Producto: "+this.nombre);
        console.log("Precio: "+this.precio);
    }
}
producto.verProducto();
console.log(producto.stock);

class Producto {
    constructor(id, nombre, precio) {
        this.id=id;
        this.nombre=nombre;
        this.precio=precio;
    }
    verProducto(){
        console.log("id: "+this.id+" | "+this.nombre+" | "+this.precio);
    }
}
let coca=new Producto(1,"cocacola"+11);
let pepsi=new Producto(2,"pepsi"+9);
let fanta=new Producto(3,"fanta"+15);
let catalogoProductos=[coca,pepsi,fanta];