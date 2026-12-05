fn main() {
  let nc = String::from("Libros"); // 'nc' es el dueño del texto
  let otro = nc; // El ownership se MUEVE a 'otro'. 'nc' muere aquí.

  // ERROR borrow of moved value: nc
  // Ese código NO compilará y te lanzará un error (borrow of moved value: nc) porque intentas imprimir nc después de haberle regalado su propiedad a otro.
//   println!("Res: {:?}", nc); 

  println!("Res: {:?}", otro); 
}