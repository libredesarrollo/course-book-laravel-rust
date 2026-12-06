
// Reglas estrictas: Debes decir exactamente cuántos parámetros recibe y de qué tipo es cada uno.
// Siempre recibe exactamente 2 números (i32) y devuelve 1 número
fn sumar(a: i32, b: i32) -> i32 {
    a + b
}

// Definimos la macro ANTES de usarla
macro_rules! sumar {
    // $a:expr y $b:expr significan: "acepta cualquier expresión válida en Rust"
    ($a:expr, $b:expr) => {
        // Reemplaza la llamada por una suma normal
        $a + $b
    };
}


fn main() {
//   let resultado = sumar(5, 3); // Llamada normal (sin !)

  let n = 8;
//   let resultado = sumar(5, n); // Llamada normal (sin !)
  
//   println!("Res: {:?}", resultado);

  // macro
  // Funciona con un entero y una referencia (&n)
    let resultado = sumar!(5, &n); 
    println!("Res: {:?}", resultado); // Imprime: Res: 13

    // También funciona con decimales (f64) sin cambiar nada
    let decimales = sumar!(2.5, 4.1);
    println!("Decimales: {:?}", decimales); // Imprime: Decimales: 6.6
}