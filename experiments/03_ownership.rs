fn main() {

  //******** tipos simples
  let n = 8;
  let u = n;
  println!("n: {:?}", n); 
  println!("u: {:?}", u); 

  let nc = String::from("Libros"); // 'nc' es el dueño del texto
  let otro = nc.clone(); // El ownership se MUEVE a 'otro'. 'nc' muere aquí.

  //******** tipos complejos
  // ERROR borrow of moved value: nc
  // Ese código NO compilará y te lanzará un error (borrow of moved value: nc) porque intentas imprimir nc después de haberle regalado su propiedad a otro.
  println!("Res: {:?}", nc); 

  println!("Res: {:?}", otro); 

  //******** Borrowing / Préstamo

  let nc = String::from("Libros"); // 'nc' sigue siendo el dueño
  dbg!(&nc); 

  println!("Borrowing Res: {:?}", nc); 

}