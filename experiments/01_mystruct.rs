
#[derive(Debug, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}

// // Esto es lo que Rust genera automáticamente por ti:
// impl PartialEq for Point {
//     fn eq(&self, other: &Self) -> bool {
//         self.x == other.x && self.y == other.y
//     }
// }

fn main(){
    let p1 = Point { x: 10, y: 20 };
    let p2 = Point { x: 100, y: 20 };
    let res = p1 == p2;
    println!("Formato compacto: {:?}", p1);
    println!("p1 == p2: {:?}", res);
}


// #[derive(Debug, Clone, PartialEq)]
// struct Point {
//     x: i32,
//     y: i32,
// }

// fn main() {
//     let p1 = Point { x: 10, y: 20 };

//     // 1. Debug: Imprimir la estructura en consola
//     println!("Formato compacto: {:?}", p1);
//     println!("Formato embellecido:\n{:#?}", p1);
//     dbg!(&p1); // Imprime archivo, línea, nombre de variable y valor

//     // 2. Clone: Crear una copia explícita
//     let mut p2 = p1.clone(); 
//     p2.x = 99; // Modificamos la copia sin afectar a p1

//     println!("Original: {:?}, Copia modificada: {:?}", p1, p2);

//     // 3. PartialEq: Comparar instancias con == y !=
//     let p3 = Point { x: 10, y: 20 };
    
//     println!("¿p1 es igual a p3?: {}", p1 == p3); // true
//     println!("¿p1 es distinto de p2?: {}", p1 != p2); // true
//     assert_eq!(p1, p3); // Muy usado en tests; no hace nada si son iguales
// }